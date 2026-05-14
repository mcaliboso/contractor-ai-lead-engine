"use client";

import { useState, useRef } from "react";
import { getSupabaseBrowser } from "@/lib/supabase/client";
import { recordPhoto } from "@/actions/upload";
import { v4 as uuidv4 } from "uuid";

interface PhotoUploadProps {
  leadId: string;
  sessionId: string;
}

interface UploadedPhoto {
  filename: string;
  url: string;
}

export default function PhotoUpload({ leadId, sessionId }: PhotoUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;

    const file = files[0];
    setError(null);

    if (!file.type.startsWith("image/")) {
      setError("Only image files are supported.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("File must be under 10 MB.");
      return;
    }

    setUploading(true);

    try {
      const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
      const path = `leads/${sessionId}/${uuidv4()}.${ext}`;

      const supabase = getSupabaseBrowser();
      const { data, error: uploadError } = await supabase.storage
        .from("lead-photos")
        .upload(path, file, { contentType: file.type, upsert: false });

      if (uploadError) throw new Error(uploadError.message);

      const { data: urlData } = supabase.storage
        .from("lead-photos")
        .getPublicUrl(data.path);

      await recordPhoto(leadId, data.path, urlData.publicUrl, file.name);

      setPhotos((prev) => [...prev, { filename: file.name, url: urlData.publicUrl }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed. Please try again.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div className="border-t border-slate-100 p-3 bg-slate-50">
      <p className="text-xs font-medium text-[#475569] mb-2">📎 Upload a photo of the damage</p>

      {error && (
        <p className="text-xs text-red-600 mb-2">{error}</p>
      )}

      {photos.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-2">
          {photos.map((photo) => (
            <div key={photo.url} className="relative group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.url}
                alt={photo.filename}
                className="w-16 h-16 rounded-lg object-cover border border-slate-200"
              />
              <div className="absolute inset-0 bg-black/40 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />

      <button
        onClick={() => inputRef.current?.click()}
        disabled={uploading}
        className="w-full border border-dashed border-slate-300 rounded-xl py-2 text-xs text-[#64748b] hover:border-[#ea580c] hover:text-[#ea580c] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
      >
        {uploading ? (
          <>
            <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Uploading...
          </>
        ) : (
          <>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Choose photo (max 10 MB)
          </>
        )}
      </button>
    </div>
  );
}
