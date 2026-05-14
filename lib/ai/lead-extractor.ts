import type { ChatMessage, LeadData, LeadServiceType, LeadUrgency } from "@/lib/types/database";

const PHONE_RE = /(\+?1[-.\s]?)?(\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4})/;
const EMAIL_RE = /[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}/;

const SERVICE_KEYWORDS: Record<LeadServiceType, string[]> = {
  inspection: ["inspect", "inspection", "check", "assess", "look at"],
  repair: ["repair", "fix", "patch", "leak", "leaking", "missing shingle", "flashing"],
  replacement: ["replace", "replacement", "new roof", "tear off", "full roof", "reroof"],
  gutters: ["gutter", "gutters", "downspout", "drainage"],
  emergency: ["emergency", "urgent", "active leak", "flooding", "tree fell", "storm damage", "disaster"],
  other: ["not sure", "unsure", "don't know", "other"],
};

const URGENCY_KEYWORDS: Record<LeadUrgency, string[]> = {
  emergency: ["emergency", "active leak", "right now", "asap", "immediately", "flooding", "urgent", "fallen tree"],
  urgent: ["48 hours", "couple days", "soon", "quick", "this week if possible", "urgent"],
  standard: ["this week", "within a week", "whenever", "standard"],
  flexible: ["flexible", "no rush", "whenever", "no hurry", "planning"],
};

function extractText(messages: ChatMessage[], role: "user" | "assistant"): string {
  return messages
    .filter((m) => m.role === role)
    .map((m) => m.content)
    .join(" ");
}

function extractPhone(text: string): string | null {
  const match = text.match(PHONE_RE);
  if (!match) return null;
  return match[0].replace(/\D/g, "").replace(/^1/, "").replace(/(\d{3})(\d{3})(\d{4})/, "($1) $2-$3");
}

function extractEmail(text: string): string | null {
  const match = text.match(EMAIL_RE);
  return match ? match[0].toLowerCase() : null;
}

function extractName(messages: ChatMessage[]): string | null {
  const assistantText = extractText(messages, "assistant");

  // Look for name confirmation patterns like "Thanks, John!" or "Nice to meet you, Sarah"
  const namePatterns = [
    /(?:thanks?|thank you|nice to meet you|great|hi|hello),?\s+([A-Z][a-z]+)/g,
    /(?:got it|perfect|wonderful),?\s+([A-Z][a-z]+)/g,
  ];

  for (const pattern of namePatterns) {
    const match = pattern.exec(assistantText);
    if (match) return match[1];
  }

  // Try extracting from user messages — first message often has a name
  const userText = extractText(messages, "user");
  const userNamePattern = /(?:my name is|i'm|i am|this is)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/i;
  const userMatch = userText.match(userNamePattern);
  if (userMatch) return userMatch[1];

  return null;
}

function extractServiceType(text: string): LeadServiceType | null {
  const lower = text.toLowerCase();
  for (const [type, keywords] of Object.entries(SERVICE_KEYWORDS)) {
    if (keywords.some((kw) => lower.includes(kw))) {
      return type as LeadServiceType;
    }
  }
  return null;
}

function extractUrgency(text: string): LeadUrgency {
  const lower = text.toLowerCase();
  for (const [level, keywords] of Object.entries(URGENCY_KEYWORDS)) {
    if (keywords.some((kw) => lower.includes(kw))) {
      return level as LeadUrgency;
    }
  }
  return "standard";
}

function extractCity(text: string): string | null {
  const cities = [
    "Denver", "Aurora", "Lakewood", "Arvada", "Westminster",
    "Thornton", "Centennial", "Highlands Ranch", "Castle Rock",
    "Parker", "Englewood", "Littleton", "Boulder", "Broomfield",
    "Longmont", "Fort Collins", "Colorado Springs",
  ];
  const lower = text.toLowerCase();
  const found = cities.find((c) => lower.includes(c.toLowerCase()));
  return found ?? null;
}

export function extractLeadData(
  sessionId: string,
  messages: ChatMessage[]
): Partial<LeadData> {
  const allText = messages.map((m) => m.content).join(" ");
  const userText = extractText(messages, "user");

  return {
    session_id: sessionId,
    name: extractName(messages),
    phone: extractPhone(userText),
    email: extractEmail(userText),
    city: extractCity(allText),
    service_type: extractServiceType(allText),
    urgency: extractUrgency(allText),
    description: null,
    address: null,
    preferred_callback: null,
  };
}

export function isLeadReady(data: Partial<LeadData>): boolean {
  const hasContact = Boolean(data.phone || data.email);
  const hasService = Boolean(data.service_type);
  const hasName = Boolean(data.name);
  return hasName && hasContact && hasService;
}
