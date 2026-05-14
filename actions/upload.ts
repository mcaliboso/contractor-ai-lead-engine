"use server";

import { createServiceClient } from "@/lib/supabase/server";

export async function recordPhoto(
  leadId: string,
  storagePath: string,
  publicUrl: string,
  filename: string
): Promise<void> {
  const supabase = createServiceClient();

  const { error } = await supabase.from("lead_photos").insert({
    lead_id: leadId,
    storage_path: storagePath,
    public_url: publicUrl,
    filename,
  });

  if (error) throw new Error(error.message);
}
