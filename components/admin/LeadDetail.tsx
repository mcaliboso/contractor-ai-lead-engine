"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import StatusBadge from "./StatusBadge";
import NoteForm from "./NoteForm";
import { updateLeadStatus } from "@/actions/leads";
import { STATUS_LABELS, SERVICE_TYPES, URGENCY_LEVELS } from "@/lib/constants";
import type { LeadWithDetails, LeadStatus, StaffNote } from "@/lib/types/database";

interface LeadDetailProps {
  lead: LeadWithDetails;
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function InfoRow({ label, value }: { label: string; value: string | null | undefined }) {
  if (!value) return null;
  return (
    <div>
      <dt className="text-xs font-medium text-[#94a3b8] uppercase tracking-wider">{label}</dt>
      <dd className="mt-1 text-sm text-[#1e293b]">{value}</dd>
    </div>
  );
}

export default function LeadDetail({ lead: initialLead }: LeadDetailProps) {
  const [lead, setLead] = useState(initialLead);
  const [notes, setNotes] = useState(initialLead.notes);
  const [isPending, startTransition] = useTransition();

  const serviceLabel = SERVICE_TYPES.find((s) => s.value === lead.service_type)?.label;
  const urgencyLabel = URGENCY_LEVELS.find((u) => u.value === lead.urgency)?.label;

  function handleStatusChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const newStatus = e.target.value as LeadStatus;
    startTransition(async () => {
      await updateLeadStatus(lead.id, newStatus);
      setLead((prev) => ({ ...prev, status: newStatus }));
    });
  }

  function handleNoteAdded(note: StaffNote) {
    setNotes((prev) => [...prev, note]);
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Back nav */}
      <a
        href="/admin/dashboard"
        className="inline-flex items-center gap-2 text-sm text-[#64748b] hover:text-[#1e293b] transition-colors mb-6"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Leads
      </a>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold text-[#1e293b]">
              {lead.name ?? "Unknown Contact"}
            </h1>
            <StatusBadge status={lead.status} />
          </div>
          <p className="text-[#64748b] text-sm">
            Lead received {formatDate(lead.created_at)} · Source:{" "}
            <span className="font-medium capitalize">{lead.source}</span>
          </p>
        </div>

        {/* Status selector */}
        <div className="flex items-center gap-3">
          <label htmlFor="status-select" className="text-sm font-medium text-[#475569]">
            Status:
          </label>
          <select
            id="status-select"
            value={lead.status}
            onChange={handleStatusChange}
            disabled={isPending}
            className="border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#ea580c]/30 focus:border-[#ea580c] bg-white transition-colors disabled:opacity-60"
          >
            {(Object.keys(STATUS_LABELS) as LeadStatus[]).map((s) => (
              <option key={s} value={s}>
                {STATUS_LABELS[s].label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: Contact info + summary */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-100">
            <h2 className="font-semibold text-[#1e293b] mb-4 text-sm uppercase tracking-wider">
              Contact Info
            </h2>
            <dl className="space-y-3">
              <InfoRow label="Name" value={lead.name} />
              <InfoRow label="Phone" value={lead.phone} />
              <InfoRow label="Email" value={lead.email} />
              <InfoRow label="City" value={lead.city} />
              <InfoRow label="Address" value={lead.address} />
              <InfoRow label="Service Needed" value={serviceLabel} />
              <InfoRow label="Urgency" value={urgencyLabel} />
              <InfoRow label="Preferred Callback" value={lead.preferred_callback} />
            </dl>
          </div>

          {lead.description && (
            <div className="bg-white rounded-2xl p-6 border border-slate-100">
              <h2 className="font-semibold text-[#1e293b] mb-3 text-sm uppercase tracking-wider">
                Description
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed">{lead.description}</p>
            </div>
          )}

          {lead.summary && (
            <div className="bg-amber-50 rounded-2xl p-6 border border-amber-200">
              <h2 className="font-semibold text-[#1e293b] mb-3 text-sm uppercase tracking-wider flex items-center gap-2">
                <span>✨</span> AI Summary
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed">{lead.summary}</p>
            </div>
          )}
        </div>

        {/* Middle: Conversation */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100">
          <h2 className="font-semibold text-[#1e293b] mb-4 text-sm uppercase tracking-wider">
            Chat Conversation ({lead.messages.length} messages)
          </h2>
          {lead.messages.length === 0 ? (
            <p className="text-sm text-[#94a3b8]">No chat messages recorded.</p>
          ) : (
            <div className="space-y-3 max-h-[600px] overflow-y-auto chat-scroll pr-1">
              {lead.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] px-3 py-2 rounded-xl text-xs leading-relaxed ${
                      msg.role === "user"
                        ? "bg-[#ea580c] text-white"
                        : "bg-slate-100 text-[#1e293b]"
                    }`}
                  >
                    <p className="mb-1 font-semibold opacity-70">
                      {msg.role === "user" ? "Customer" : "Summit AI"}
                    </p>
                    {msg.content}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Photos + Notes */}
        <div className="space-y-6">
          {/* Photos */}
          <div className="bg-white rounded-2xl p-6 border border-slate-100">
            <h2 className="font-semibold text-[#1e293b] mb-4 text-sm uppercase tracking-wider">
              Photos ({lead.photos.length})
            </h2>
            {lead.photos.length === 0 ? (
              <p className="text-sm text-[#94a3b8]">No photos uploaded.</p>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {lead.photos.map((photo) => (
                  <a
                    key={photo.id}
                    href={photo.public_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-xl overflow-hidden border border-slate-100 hover:border-[#ea580c] transition-colors"
                  >
                    <Image
                      src={photo.public_url}
                      alt={photo.filename}
                      width={200}
                      height={150}
                      className="w-full h-28 object-cover"
                    />
                    <p className="text-xs text-[#64748b] p-2 truncate">{photo.filename}</p>
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Staff Notes */}
          <div className="bg-white rounded-2xl p-6 border border-slate-100">
            <h2 className="font-semibold text-[#1e293b] mb-4 text-sm uppercase tracking-wider">
              Internal Notes ({notes.length})
            </h2>

            {notes.length > 0 && (
              <div className="space-y-3 mb-4">
                {notes.map((note) => (
                  <div key={note.id} className="bg-slate-50 rounded-xl p-4">
                    <p className="text-sm text-[#1e293b] leading-relaxed">{note.content}</p>
                    <p className="text-xs text-[#94a3b8] mt-2">{formatDate(note.created_at)}</p>
                  </div>
                ))}
              </div>
            )}

            <NoteForm leadId={lead.id} onNoteAdded={handleNoteAdded} />
          </div>
        </div>
      </div>
    </div>
  );
}
