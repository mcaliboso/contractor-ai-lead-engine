import Anthropic from "@anthropic-ai/sdk";
import { NextRequest } from "next/server";
import { SYSTEM_PROMPT } from "@/lib/ai/system-prompt";
import { extractLeadData } from "@/lib/ai/lead-extractor";
import { upsertLead, saveChatMessages, generateLeadSummary } from "@/actions/leads";
import type { ChatMessage } from "@/lib/types/database";

export const runtime = "nodejs";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// Simple in-memory IP rate limiter — adequate for demo scale
const rateLimitMap = new Map<string, { count: number; windowStart: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const WINDOW_MS = 60 * 60 * 1000; // 1 hour
  const MAX_MESSAGES = 30;

  const entry = rateLimitMap.get(ip);
  if (!entry || now - entry.windowStart > WINDOW_MS) {
    rateLimitMap.set(ip, { count: 1, windowStart: now });
    return true;
  }
  if (entry.count >= MAX_MESSAGES) return false;
  entry.count += 1;
  return true;
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  if (!checkRateLimit(ip)) {
    return new Response(
      JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
      { status: 429, headers: { "Content-Type": "application/json" } }
    );
  }

  const body = await request.json() as {
    messages: ChatMessage[];
    session_id: string;
    lead_created?: boolean;
  };

  const { messages, session_id, lead_created = false } = body;

  if (!messages || !Array.isArray(messages) || !session_id) {
    return new Response(JSON.stringify({ error: "Invalid request" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  // Only pass user/assistant messages to Anthropic — filter to last 20 for context
  const claudeMessages = messages
    .filter((m) => m.role === "user" || m.role === "assistant")
    .slice(-20)
    .map((m) => ({ role: m.role as "user" | "assistant", content: m.content }));

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const anthropicStream = client.messages.stream({
          model: "claude-haiku-4-5-20251001",
          max_tokens: 1024,
          system: SYSTEM_PROMPT,
          messages: claudeMessages,
        });

        let fullText = "";

        for await (const event of anthropicStream) {
          if (
            event.type === "content_block_delta" &&
            event.delta.type === "text_delta"
          ) {
            fullText += event.delta.text;
            // Strip <<LEAD_READY>> before sending to client
            const displayText = event.delta.text.replace(/<<LEAD_READY>>/g, "");
            if (displayText) {
              controller.enqueue(
                encoder.encode(`data: ${JSON.stringify({ text: displayText })}\n\n`)
              );
            }
          }
        }

        // After stream completes, save messages and handle lead creation
        const allMessages: ChatMessage[] = [
          ...messages,
          { role: "assistant", content: fullText.replace(/<<LEAD_READY>>/g, "").trim() },
        ];

        // Always save messages if lead already exists
        const leadData = extractLeadData(session_id, allMessages);
        const shouldCreateLead = !lead_created && fullText.includes("<<LEAD_READY>>");

        if (shouldCreateLead) {
          try {
            const lead = await upsertLead(session_id, leadData);
            await saveChatMessages(lead.id, allMessages);

            // Generate summary if not already set
            if (!lead.summary) {
              generateLeadSummary(lead.id, allMessages).catch(() => {});
            }

            controller.enqueue(
              encoder.encode(
                `data: ${JSON.stringify({ event: "lead_created", lead_id: lead.id })}\n\n`
              )
            );
          } catch (err) {
            console.error("Lead creation failed:", err);
          }
        } else if (lead_created) {
          // Update existing lead with new message data
          try {
            const lead = await upsertLead(session_id, leadData);
            await saveChatMessages(lead.id, allMessages);
          } catch (err) {
            console.error("Message save failed:", err);
          }
        }

        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        controller.close();
      } catch (err) {
        console.error("Chat stream error:", err);
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({ text: "I'm having trouble responding right now. Please call us at (720) 555-0100." })}\n\n`
          )
        );
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
