"use client";

import { useState, useEffect } from "react";
import { COMPANY } from "@/lib/constants";

export default function EmergencyBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem("summit_banner_dismissed");
    if (!dismissed) setVisible(true);
  }, []);

  function dismiss() {
    sessionStorage.setItem("summit_banner_dismissed", "1");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="relative z-30 bg-[#ea580c] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm">
            <span className="text-lg">⚠️</span>
            <p className="font-medium">
              <span className="font-bold">Emergency?</span> If you have an active leak, electrical hazard, or structural
              danger — call us immediately:{" "}
              <a
                href={`tel:${COMPANY.phone.replace(/\D/g, "")}`}
                className="underline font-bold hover:no-underline"
              >
                {COMPANY.phone}
              </a>
              {" "}or{" "}
              <a href="tel:911" className="underline font-bold hover:no-underline">
                911
              </a>{" "}
              for life-threatening emergencies.
            </p>
          </div>
          <button
            onClick={dismiss}
            aria-label="Dismiss banner"
            className="shrink-0 text-white/80 hover:text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
