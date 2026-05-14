import Link from "next/link";
import { SERVICE_TYPES, COMPANY } from "@/lib/constants";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Roofing Services | Summit Roofing & Restoration",
  description:
    "Comprehensive roofing services in Denver metro: inspections, repairs, full replacements, gutters, and 24/7 emergency service.",
};

const SERVICE_DETAILS = {
  inspection: {
    overview:
      "Our certified inspectors perform a thorough top-to-bottom assessment of your entire roof system — shingles, flashing, gutters, vents, and more. You receive a detailed written report with photos.",
    includes: [
      "Full shingle and membrane assessment",
      "Flashing and sealant inspection",
      "Gutter and drainage check",
      "Attic ventilation review",
      "Detailed written report with photos",
      "Free repair or replacement estimate",
    ],
  },
  repair: {
    overview:
      "Whether it's a few missing shingles, a flashing leak, or storm damage, our repair team responds quickly with quality materials and lasting fixes. Most repairs are completed same-day.",
    includes: [
      "Shingle replacement (any quantity)",
      "Flashing repair and resealing",
      "Leak detection and waterproofing",
      "Vent and chimney repair",
      "Storm damage patching",
      "Emergency tarp and dry-in services",
    ],
  },
  replacement: {
    overview:
      "When repair isn't enough, we handle full tear-off and replacement with premium materials from top manufacturers. We'll help you choose the right system for your home and budget.",
    includes: [
      "Complete tear-off and disposal",
      "Decking repair and replacement",
      "Ice and water shield installation",
      "Premium shingle, metal, or TPO options",
      "Ridge cap and ventilation upgrade",
      "10-year workmanship warranty",
    ],
  },
  gutters: {
    overview:
      "Properly functioning gutters protect your foundation, siding, and landscaping. We install, repair, and clean all gutter types with seamless options for maximum curb appeal.",
    includes: [
      "Seamless aluminum gutter installation",
      "K-style and half-round options",
      "Downspout repositioning",
      "Gutter guard installation",
      "Annual cleaning service",
      "Fascia and soffit inspection",
    ],
  },
  emergency: {
    overview:
      "When disaster strikes, we respond 24/7. Our emergency team provides immediate temporary protection to prevent further damage, then follows up with permanent repairs.",
    includes: [
      "24/7 emergency dispatch",
      "Emergency tarp and dry-in",
      "Storm damage documentation",
      "Insurance claim support",
      "Temporary weatherproofing",
      "Same-week permanent repair scheduling",
    ],
  },
  other: {
    overview:
      "Not sure what you need? Our team is happy to assess any roofing concern. We also handle skylights, solar panel flashing, chimney caps, and more.",
    includes: [
      "Skylight installation and sealing",
      "Chimney cap and crown repair",
      "Solar panel flashing",
      "Roof coating applications",
      "Flat roof / TPO systems",
      "Custom consultations",
    ],
  },
};

export default function ServicesPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-[#1e293b] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#f97316] font-semibold text-sm uppercase tracking-wider mb-3">
            Our Services
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Expert Roofing, Every Service
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto mb-10">
            From a simple inspection to a complete replacement, Summit Roofing handles it all
            with certified professionals and quality materials.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/quote"
              className="bg-[#ea580c] text-white font-semibold px-8 py-4 rounded-xl hover:bg-[#c2410c] transition-colors"
            >
              Request Free Estimate
            </Link>
            <a
              href={`tel:${COMPANY.phone.replace(/\D/g, "")}`}
              className="bg-white/10 text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/20 transition-colors border border-white/20"
            >
              Call {COMPANY.phone}
            </a>
          </div>
        </div>
      </section>

      {/* Service detail cards */}
      <section className="py-24 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {SERVICE_TYPES.map((service) => {
              const details = SERVICE_DETAILS[service.value];
              return (
                <div
                  key={service.value}
                  id={service.value}
                  className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100"
                >
                  <div className="grid lg:grid-cols-2 gap-8">
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-3xl">{service.icon}</span>
                        <h2 className="text-2xl font-bold text-[#1e293b]">{service.label}</h2>
                      </div>
                      <p className="text-[#64748b] leading-relaxed mb-6">{details.overview}</p>
                      {service.value === "emergency" && (
                        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
                          <p className="text-red-700 text-sm font-semibold">
                            ⚡ Active emergency? Call us now: {COMPANY.phone}
                          </p>
                          <p className="text-red-600 text-sm mt-1">
                            Our emergency line is available 24 hours a day, 7 days a week.
                          </p>
                        </div>
                      )}
                      <Link
                        href="/quote"
                        className="inline-flex items-center gap-2 bg-[#ea580c] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#c2410c] transition-colors text-sm"
                      >
                        Get a Free Estimate
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </Link>
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1e293b] text-sm uppercase tracking-wider mb-4">
                        What&apos;s Included
                      </h3>
                      <ul className="space-y-2">
                        {details.includes.map((item) => (
                          <li key={item} className="flex items-start gap-3 text-sm text-[#475569]">
                            <svg className="w-4 h-4 text-[#ea580c] mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                            </svg>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
