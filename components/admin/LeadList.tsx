import LeadCard from "./LeadCard";
import type { Lead } from "@/lib/types/database";

interface LeadListProps {
  leads: Lead[];
}

export default function LeadList({ leads }: LeadListProps) {
  if (leads.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-4xl mb-4">📭</div>
        <p className="text-[#1e293b] font-semibold">No leads found</p>
        <p className="text-[#64748b] text-sm mt-1">
          Leads will appear here when customers contact you via the AI chat widget or quote form.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {leads.map((lead) => (
        <LeadCard key={lead.id} lead={lead} />
      ))}
    </div>
  );
}
