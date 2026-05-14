import { SERVICE_AREAS, COMPANY } from "@/lib/constants";

export default function ServiceAreas() {
  return (
    <section className="py-24 bg-[#1e293b] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <p className="text-[#f97316] font-semibold text-sm uppercase tracking-wider mb-3">
              Service Areas
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Proud to Serve the Denver Metro
            </h2>
            <p className="text-white/70 text-lg mb-8 leading-relaxed">
              We&apos;re a locally owned and operated roofing company serving homeowners and businesses
              throughout the greater Denver area. If you&apos;re not sure we cover your location, give us a call!
            </p>
            <a
              href={`tel:${COMPANY.phone.replace(/\D/g, "")}`}
              className="inline-flex items-center gap-2 bg-[#ea580c] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#c2410c] transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Check Your Area — {COMPANY.phone}
            </a>
          </div>

          {/* Right — Area grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {SERVICE_AREAS.map((area) => (
              <div
                key={area}
                className="bg-white/10 rounded-xl px-4 py-3 text-sm font-medium text-white/90 flex items-center gap-2 hover:bg-white/15 transition-colors"
              >
                <svg className="w-3.5 h-3.5 text-[#f97316] shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
                {area}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
