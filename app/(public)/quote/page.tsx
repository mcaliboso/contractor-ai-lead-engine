import type { Metadata } from "next";
import QuoteForm from "./_components/QuoteForm";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Request a Free Inspection | Summit Roofing & Restoration",
  description: "Request your free roof inspection in Denver, CO. No obligation estimate from Summit Roofing & Restoration.",
};

export default function QuotePage() {
  return (
    <div className="pt-20 min-h-screen bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — info */}
          <div className="lg:sticky lg:top-24">
            <p className="text-[#ea580c] font-semibold text-sm uppercase tracking-wider mb-3">
              Free Estimate
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#1e293b] mb-6">
              Request a Free Roof Inspection
            </h1>
            <p className="text-[#64748b] text-lg mb-8 leading-relaxed">
              Fill out the form and our team will contact you within one business day to schedule
              your free, no-obligation roof inspection and estimate.
            </p>

            <div className="space-y-4 mb-8">
              {[
                { icon: "✓", text: "Free, no-obligation estimate" },
                { icon: "✓", text: "Licensed and insured team" },
                { icon: "✓", text: "10-year workmanship warranty" },
                { icon: "✓", text: "We work with all insurance companies" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3 text-[#475569]">
                  <span className="w-6 h-6 rounded-full bg-[#ea580c]/10 text-[#ea580c] flex items-center justify-center text-xs font-bold shrink-0">
                    {item.icon}
                  </span>
                  <span className="text-sm">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="bg-[#1e293b] rounded-2xl p-6 text-white">
              <p className="text-sm font-semibold mb-1">Need immediate help?</p>
              <p className="text-white/70 text-sm mb-4">For emergencies, call us directly — 24/7 availability.</p>
              <a
                href={`tel:${COMPANY.phone.replace(/\D/g, "")}`}
                className="flex items-center gap-2 text-[#f97316] font-bold text-lg hover:text-[#fb923c] transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {COMPANY.phone}
              </a>
            </div>
          </div>

          {/* Right — form */}
          <QuoteForm />
        </div>
      </div>
    </div>
  );
}
