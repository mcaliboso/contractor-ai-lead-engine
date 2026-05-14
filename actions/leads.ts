"use server";

import { createServiceClient, createClient } from "@/lib/supabase/server";
import Anthropic from "@anthropic-ai/sdk";
import type {
  Lead,
  LeadData,
  LeadMessage,
  LeadStatus,
  LeadWithDetails,
  ChatMessage,
  LeadFilters,
} from "@/lib/types/database";

export async function upsertLead(
  sessionId: string,
  data: Partial<LeadData>
): Promise<Lead> {
  const supabase = createServiceClient();

  const payload: Record<string, unknown> = { session_id: sessionId, source: "chat" };
  if (data.name) payload.name = data.name;
  if (data.phone) payload.phone = data.phone;
  if (data.email) payload.email = data.email;
  if (data.city) payload.city = data.city;
  if (data.address) payload.address = data.address;
  if (data.service_type) payload.service_type = data.service_type;
  if (data.description) payload.description = data.description;
  if (data.urgency) payload.urgency = data.urgency;
  if (data.preferred_callback) payload.preferred_callback = data.preferred_callback;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: lead, error } = await (supabase as any)
    .from("leads")
    .upsert(payload, { onConflict: "session_id" })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return lead as Lead;
}

export async function saveChatMessages(
  leadId: string,
  messages: ChatMessage[]
): Promise<void> {
  const supabase = createServiceClient();

  // Delete existing messages for this lead and re-insert all (simplest dedup approach)
  await supabase.from("lead_messages").delete().eq("lead_id", leadId);

  const rows = messages.map((m) => ({
    lead_id: leadId,
    role: m.role as "user" | "assistant",
    content: m.content,
  }));

  const { error } = await supabase.from("lead_messages").insert(rows);
  if (error) throw new Error(error.message);
}

export async function generateLeadSummary(
  leadId: string,
  messages: ChatMessage[]
): Promise<string> {
  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

  const transcript = messages
    .map((m) => `${m.role === "user" ? "Customer" : "AI"}: ${m.content}`)
    .join("\n");

  const response = await client.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 256,
    messages: [
      {
        role: "user",
        content: `Summarize this roofing lead conversation in 2-3 sentences. Include the customer's service need, location if mentioned, urgency, and any key details. Be concise and factual.\n\nConversation:\n${transcript}`,
      },
    ],
  });

  const summary =
    response.content[0].type === "text" ? response.content[0].text : "";

  const supabase = createServiceClient();
  await supabase.from("leads").update({ summary }).eq("id", leadId);

  return summary;
}

export async function updateLeadStatus(
  leadId: string,
  status: LeadStatus
): Promise<void> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  const { error } = await supabase
    .from("leads")
    .update({ status })
    .eq("id", leadId);

  if (error) throw new Error(error.message);
}

export async function getLeads(filters: LeadFilters = {}): Promise<Lead[]> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  let query = supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });

  if (filters.status && filters.status !== "all") {
    query = query.eq("status", filters.status);
  }

  if (filters.search) {
    const term = `%${filters.search}%`;
    query = query.or(`name.ilike.${term},email.ilike.${term},phone.ilike.${term},city.ilike.${term}`);
  }

  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return (data ?? []) as Lead[];
}

export async function getLead(id: string): Promise<LeadWithDetails | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  const [leadResult, messagesResult, photosResult, notesResult] = await Promise.all([
    supabase.from("leads").select("*").eq("id", id).single(),
    supabase
      .from("lead_messages")
      .select("*")
      .eq("lead_id", id)
      .order("created_at", { ascending: true }),
    supabase
      .from("lead_photos")
      .select("*")
      .eq("lead_id", id)
      .order("created_at", { ascending: true }),
    supabase
      .from("staff_notes")
      .select("*")
      .eq("lead_id", id)
      .order("created_at", { ascending: true }),
  ]);

  if (leadResult.error || !leadResult.data) return null;

  return {
    ...(leadResult.data as Lead),
    messages: (messagesResult.data ?? []) as LeadMessage[],
    photos: photosResult.data ?? [],
    notes: notesResult.data ?? [],
  };
}

export async function submitQuoteRequest(formData: FormData) {
  const name = formData.get("name") as string;
  const phone = formData.get("phone") as string;
  const email = formData.get("email") as string | null;
  const address = formData.get("address") as string;
  const service_type = formData.get("service_type") as string;
  const urgency = (formData.get("urgency") as string) || "standard";
  const description = formData.get("description") as string | null;

  if (!name || !phone || !address || !service_type) {
    return { error: "Please fill in all required fields." };
  }

  const supabase = createServiceClient();
  const { error } = await supabase.from("leads").insert({
    name,
    phone,
    email: email || null,
    address,
    service_type: service_type as Lead["service_type"],
    urgency: urgency as Lead["urgency"],
    description: description || null,
    source: "form",
  });

  if (error) {
    console.error("Quote form error:", error);
    return { error: "Something went wrong. Please call us at (720) 555-0100." };
  }

  return { success: true };
}
