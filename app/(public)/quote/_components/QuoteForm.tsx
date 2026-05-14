"use client";

import { useState, useTransition } from "react";
import { submitQuoteRequest } from "@/actions/leads";
import { SERVICE_TYPES, URGENCY_LEVELS } from "@/lib/constants";

export default function QuoteForm() {
  const [isPending, startTransition] = useTransition();
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await submitQuoteRequest(formData);
      if (result.error) {
        setError(result.error);
      } else {
        setSubmitted(true);
      }
    });
  }

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl p-10 shadow-sm border border-slate-100 text-center">
        <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-[#1e293b] mb-3">Request Received!</h2>
        <p className="text-[#64748b]">
          Thank you! A member of our team will contact you within one business day to schedule your
          free inspection. For urgent matters, please call{" "}
          <a href="tel:7205550100" className="text-[#ea580c] font-semibold">
            (720) 555-0100
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 space-y-5">
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm">
          {error}
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-[#1e293b] mb-2">
            Full Name <span className="text-[#ea580c]">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="John Smith"
            className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#ea580c]/30 focus:border-[#ea580c] transition-colors"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-[#1e293b] mb-2">
            Phone Number <span className="text-[#ea580c]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="(720) 555-0000"
            className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#ea580c]/30 focus:border-[#ea580c] transition-colors"
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-[#1e293b] mb-2">
          Email Address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="john@example.com"
          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#ea580c]/30 focus:border-[#ea580c] transition-colors"
        />
      </div>

      <div>
        <label htmlFor="address" className="block text-sm font-medium text-[#1e293b] mb-2">
          Property Address <span className="text-[#ea580c]">*</span>
        </label>
        <input
          id="address"
          name="address"
          type="text"
          required
          placeholder="123 Main St, Denver, CO 80201"
          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#ea580c]/30 focus:border-[#ea580c] transition-colors"
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="service_type" className="block text-sm font-medium text-[#1e293b] mb-2">
            Service Needed <span className="text-[#ea580c]">*</span>
          </label>
          <select
            id="service_type"
            name="service_type"
            required
            className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#ea580c]/30 focus:border-[#ea580c] transition-colors bg-white"
          >
            <option value="">Select a service...</option>
            {SERVICE_TYPES.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="urgency" className="block text-sm font-medium text-[#1e293b] mb-2">
            Urgency
          </label>
          <select
            id="urgency"
            name="urgency"
            className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#ea580c]/30 focus:border-[#ea580c] transition-colors bg-white"
          >
            {URGENCY_LEVELS.map((u) => (
              <option key={u.value} value={u.value}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-[#1e293b] mb-2">
          Describe the Issue
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          placeholder="Tell us what's going on with your roof..."
          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#ea580c]/30 focus:border-[#ea580c] transition-colors resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full bg-[#ea580c] text-white font-semibold py-4 rounded-xl hover:bg-[#c2410c] transition-colors disabled:opacity-60 disabled:cursor-not-allowed text-sm"
      >
        {isPending ? "Submitting..." : "Request Free Inspection →"}
      </button>

      <p className="text-center text-xs text-[#94a3b8]">
        No spam. No pressure. We&apos;ll only contact you about your estimate.
      </p>
    </form>
  );
}
