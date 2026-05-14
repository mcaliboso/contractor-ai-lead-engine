import { Suspense } from "react";
import { getLeads } from "@/actions/leads";
import LeadList from "@/components/admin/LeadList";
import LeadFilters from "@/components/admin/LeadFilters";
import type { LeadFilters as Filters } from "@/lib/types/database";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Leads Dashboard | Summit Roofing Admin",
};

interface PageProps {
  searchParams: Promise<{ status?: string; search?: string }>;
}

async function LeadsSection({ filters }: { filters: Filters }) {
  const leads = await getLeads(filters);
  return <LeadList leads={leads} />;
}

export default async function DashboardPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const filters: Filters = {
    status: (params.status as Filters["status"]) || "all",
    search: params.search || "",
  };

  return (
    <div>
      {/* Page header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#1e293b]">Leads</h1>
          <p className="text-[#64748b] text-sm mt-1">
            Manage and follow up on incoming leads from the AI chat and quote form.
          </p>
        </div>
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-[#64748b] hover:text-[#1e293b] transition-colors border border-slate-200 rounded-xl px-4 py-2 bg-white hover:border-slate-300"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
          View Website
        </a>
      </div>

      <LeadFilters />

      <Suspense
        fallback={
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="bg-white rounded-xl border border-slate-100 p-5 animate-pulse">
                <div className="h-4 bg-slate-200 rounded w-1/3 mb-2" />
                <div className="h-3 bg-slate-100 rounded w-1/2" />
              </div>
            ))}
          </div>
        }
      >
        <LeadsSection filters={filters} />
      </Suspense>
    </div>
  );
}
