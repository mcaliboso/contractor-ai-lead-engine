"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import type { ChatMessage } from "@/lib/types/database";

type ChatPhase = "idle" | "collecting" | "complete";

interface ChatState {
  messages: ChatMessage[];
  isOpen: boolean;
  isTyping: boolean;
  leadCreated: boolean;
  leadId: string | null;
  phase: ChatPhase;
}

const INITIAL_MESSAGE: ChatMessage = {
  role: "assistant",
  content:
    "Hi there! 👋 I'm Summit AI, the virtual assistant for Summit Roofing & Restoration. Whether you need a free inspection, have a repair question, or are dealing with an urgent issue — I'm here to help. What can I do for you today?",
};

function getOrCreateSessionId(): string {
  if (typeof window === "undefined") return "";
  const stored = sessionStorage.getItem("summit_session_id");
  if (stored) return stored;
  const newId = crypto.randomUUID();
  sessionStorage.setItem("summit_session_id", newId);
  return newId;
}

export function useChat() {
  const sessionIdRef = useRef<string>("");

  const [state, setState] = useState<ChatState>({
    messages: [INITIAL_MESSAGE],
    isOpen: false,
    isTyping: false,
    leadCreated: false,
    leadId: null,
    phase: "idle",
  });

  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    sessionIdRef.current = getOrCreateSessionId();
  }, []);

  const setOpen = useCallback((open: boolean) => {
    setState((prev) => ({ ...prev, isOpen: open }));
  }, []);

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || state.isTyping) return;

    const userMessage: ChatMessage = { role: "user", content: text.trim() };
    const newMessages: ChatMessage[] = [...state.messages, userMessage];

    setState((prev) => ({
      ...prev,
      messages: newMessages,
      isTyping: true,
      phase: "collecting",
    }));

    abortRef.current = new AbortController();

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages,
          session_id: sessionIdRef.current,
          lead_created: state.leadCreated,
        }),
        signal: abortRef.current.signal,
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      if (!response.body) throw new Error("No response body");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let assistantText = "";

      setState((prev) => ({
        ...prev,
        messages: [...prev.messages, { role: "assistant", content: "" }],
      }));

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const data = line.slice(6).trim();
          if (data === "[DONE]") break;

          try {
            const parsed = JSON.parse(data) as { text?: string; event?: string; lead_id?: string };

            if (parsed.event === "lead_created" && parsed.lead_id) {
              setState((prev) => ({
                ...prev,
                leadCreated: true,
                leadId: parsed.lead_id ?? null,
              }));
            } else if (parsed.text) {
              assistantText += parsed.text;
              const finalText = assistantText;
              setState((prev) => {
                const updated = [...prev.messages];
                updated[updated.length - 1] = { role: "assistant", content: finalText };
                return { ...prev, messages: updated };
              });
            }
          } catch {
            // JSON parse errors from incomplete chunks are expected
          }
        }
      }
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;

      setState((prev) => {
        const updated = [...prev.messages];
        updated[updated.length - 1] = {
          role: "assistant",
          content: "Sorry, I had trouble connecting. Please try again or call us at (720) 555-0100.",
        };
        return { ...prev, messages: updated };
      });
    } finally {
      setState((prev) => ({ ...prev, isTyping: false }));
    }
  }, [state.messages, state.isTyping, state.leadCreated]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  return {
    ...state,
    sessionId: sessionIdRef.current,
    setOpen,
    sendMessage,
  };
}
