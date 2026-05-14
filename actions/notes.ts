"use server";

import { createClient } from "@/lib/supabase/server";
import type { StaffNote } from "@/lib/types/database";

export async function createNote(
  leadId: string,
  content: string
): Promise<StaffNote> {
  if (!content.trim()) throw new Error("Note content is required.");

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  const { data, error } = await supabase
    .from("staff_notes")
    .insert({ lead_id: leadId, content: content.trim(), author_id: user.id })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as StaffNote;
}
