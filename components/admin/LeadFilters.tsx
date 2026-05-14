"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { STATUS_LABELS } from "@/lib/constants";
import type { LeadStatus } from "@/lib/types/database";

const STATUS_TABS: { value: "all" | LeadStatus; label: string }[] = [
  { value: "all", label: "All" },
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "booked", label: "Booked" },
  { value: "closed", label: "Closed" },
  { value: "lost", label: "Lost" },
];

export default function LeadFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  const currentStatus = (searchParams.get("status") ?? "all") as "all" | LeadStatus;
  const currentSearch = searchParams.get("search") ?? "";

  function updateParams(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    startTransition(() => {
      router.push(`/admin/dashboard?${params.toString()}`);
    });
  }

  return (
    <div className="space-y-4 mb-6">
      {/* Search */}
      <div className="relative">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          defaultValue={currentSearch}
          onChange={(e) => updateParams("search", e.target.value)}
          placeholder="Search by name, email, phone, or city..."
          className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#ea580c]/30 focus:border-[#ea580c] transition-colors"
        />
      </div>

      {/* Status tabs */}
      <div className="flex flex-wrap gap-2">
        {STATUS_TABS.map((tab) => {
          const isActive = currentStatus === tab.value;
          const colorClass =
            tab.value !== "all" && !isActive
              ? STATUS_LABELS[tab.value as LeadStatus].className
              : "";

          return (
            <button
              key={tab.value}
              onClick={() => updateParams("status", tab.value === "all" ? "" : tab.value)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? "bg-[#1e293b] text-white"
                  : `bg-white border border-slate-200 text-[#475569] hover:border-slate-300 ${colorClass}`
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
