"use client";

import { useState, useTransition } from "react";
import { createNote } from "@/actions/notes";
import type { StaffNote } from "@/lib/types/database";

interface NoteFormProps {
  leadId: string;
  onNoteAdded: (note: StaffNote) => void;
}

export default function NoteForm({ leadId, onNoteAdded }: NoteFormProps) {
  const [content, setContent] = useState("");
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!content.trim()) return;
    setError(null);

    startTransition(async () => {
      try {
        const note = await createNote(leadId, content);
        onNoteAdded(note);
        setContent("");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to save note.");
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Add an internal note..."
        rows={3}
        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#ea580c]/30 focus:border-[#ea580c] transition-colors resize-none"
      />
      <button
        type="submit"
        disabled={isPending || !content.trim()}
        className="bg-[#1e293b] text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-[#334155] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isPending ? "Saving..." : "Add Note"}
      </button>
    </form>
  );
}
