export type LeadStatus = "new" | "contacted" | "booked" | "closed" | "lost";
export type LeadUrgency = "emergency" | "urgent" | "standard" | "flexible";
export type LeadServiceType =
  | "inspection"
  | "repair"
  | "replacement"
  | "gutters"
  | "emergency"
  | "other";
export type MessageRole = "user" | "assistant";

export interface Lead {
  id: string;
  created_at: string;
  updated_at: string;
  session_id: string | null;
  name: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  city: string | null;
  service_type: LeadServiceType | null;
  description: string | null;
  urgency: LeadUrgency;
  preferred_callback: string | null;
  status: LeadStatus;
  summary: string | null;
  source: string;
}

export interface LeadMessage {
  id: string;
  lead_id: string;
  role: MessageRole;
  content: string;
  created_at: string;
}

export interface LeadPhoto {
  id: string;
  lead_id: string;
  storage_path: string;
  public_url: string;
  filename: string;
  created_at: string;
}

export interface StaffNote {
  id: string;
  lead_id: string;
  content: string;
  author_id: string | null;
  created_at: string;
}

export interface ChatMessage {
  role: MessageRole;
  content: string;
}

export interface LeadData {
  session_id: string;
  name: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  city: string | null;
  service_type: LeadServiceType | null;
  description: string | null;
  urgency: LeadUrgency;
  preferred_callback: string | null;
}

export interface LeadFilters {
  status?: LeadStatus | "all";
  search?: string;
}

export interface LeadWithDetails extends Lead {
  messages: LeadMessage[];
  photos: LeadPhoto[];
  notes: StaffNote[];
}

// Supabase database type for generic client
export type Database = {
  public: {
    Tables: {
      leads: {
        Row: Lead;
        Insert: Partial<Lead>;
        Update: Partial<Lead>;
      };
      lead_messages: {
        Row: LeadMessage;
        Insert: Omit<LeadMessage, "id" | "created_at">;
        Update: Partial<LeadMessage>;
      };
      lead_photos: {
        Row: LeadPhoto;
        Insert: Omit<LeadPhoto, "id" | "created_at">;
        Update: Partial<LeadPhoto>;
      };
      staff_notes: {
        Row: StaffNote;
        Insert: Omit<StaffNote, "id" | "created_at">;
        Update: Partial<StaffNote>;
      };
    };
  };
};
