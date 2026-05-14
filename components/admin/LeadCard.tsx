import Link from "next/link";
import StatusBadge from "./StatusBadge";
import type { Lead } from "@/lib/types/database";
import { SERVICE_TYPES } from "@/lib/constants";

interface LeadCardProps {
  lead: Lead;
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function LeadCard({ lead }: LeadCardProps) {
  const serviceLabel =
    SERVICE_TYPES.find((s) => s.value === lead.service_type)?.label ?? lead.service_type ?? "Unknown";

  return (
    <Link
      href={`/admin/dashboard/leads/${lead.id}`}
      className="block bg-white rounded-xl border border-slate-100 p-5 hover:shadow-md hover:border-slate-200 transition-all group"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-[#1e293b] truncate group-hover:text-[#ea580c] transition-colors">
              {lead.name ?? "Unknown Contact"}
            </h3>
            <StatusBadge status={lead.status} />
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-[#64748b]">
            {lead.phone && <span>📞 {lead.phone}</span>}
            {lead.email && <span>✉️ {lead.email}</span>}
            {lead.city && <span>📍 {lead.city}</span>}
          </div>
        </div>
        <div className="text-right shrink-0">
          <p className="text-xs font-medium text-[#1e293b]">{serviceLabel}</p>
          <p className="text-xs text-[#94a3b8] mt-1">{formatDate(lead.created_at)}</p>
        </div>
      </div>
      {lead.summary && (
        <p className="mt-3 text-xs text-[#64748b] line-clamp-2 leading-relaxed">{lead.summary}</p>
      )}
    </Link>
  );
}
