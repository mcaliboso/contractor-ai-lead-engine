import Link from "next/link";
import { SERVICE_TYPES } from "@/lib/constants";

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-[#ea580c] font-semibold text-sm uppercase tracking-wider mb-3">
            What We Do
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1e293b] mb-4">
            Roofing Services Built to Last
          </h2>
          <p className="text-[#64748b] text-lg max-w-2xl mx-auto">
            From routine inspections to complete replacements, we handle every aspect of your roof
            with expert care and quality materials.
          </p>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {SERVICE_TYPES.map((service) => (
            <div
              key={service.value}
              className={`bg-white rounded-2xl p-6 shadow-sm border transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 ${
                service.value === "emergency"
                  ? "border-red-200 bg-red-50"
                  : "border-slate-100"
              }`}
            >
              <div className="text-3xl mb-4">{service.icon}</div>
              <h3 className="font-bold text-[#1e293b] text-lg mb-2">{service.label}</h3>
              <p className="text-[#64748b] text-sm leading-relaxed">{service.description}</p>
              {service.value === "emergency" && (
                <div className="mt-4 text-sm font-semibold text-red-600">
                  Available 24/7 →
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-[#ea580c] font-semibold hover:gap-3 transition-all"
          >
            View all services & details
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
