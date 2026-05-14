const REVIEWS = [
  {
    name: "Karen M.",
    location: "Lakewood, CO",
    rating: 5,
    text: "Summit Roofing replaced our entire roof after a hail storm and the experience was seamless. They handled all the insurance documentation, finished in one day, and left our yard spotless. Couldn't be happier!",
    date: "March 2025",
  },
  {
    name: "David T.",
    location: "Highlands Ranch, CO",
    rating: 5,
    text: "Called them on a Sunday evening with an active leak — someone was at my house within 2 hours. Incredibly professional, fair pricing, and they fixed a shoddy job from a previous contractor. These are my go-to roofers.",
    date: "January 2025",
  },
  {
    name: "Lisa & Rob F.",
    location: "Parker, CO",
    rating: 5,
    text: "We got three quotes and Summit was not the cheapest, but they were absolutely the most professional. The crew was courteous, they showed up exactly when they said, and the quality of the work is outstanding. 10/10.",
    date: "November 2024",
  },
];

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? "text-amber-400" : "text-slate-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#ea580c] font-semibold text-sm uppercase tracking-wider mb-3">
            Customer Reviews
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1e293b] mb-4">
            Trusted by Hundreds of Homeowners
          </h2>
          <div className="flex items-center justify-center gap-2">
            <Stars rating={5} />
            <span className="text-[#64748b] text-sm font-medium">4.9 / 5 — 200+ Google Reviews</span>
          </div>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((review) => (
            <div
              key={review.name}
              className="bg-[#f8fafc] rounded-2xl p-6 border border-slate-100 hover:shadow-md transition-shadow"
            >
              <Stars rating={review.rating} />
              <p className="mt-4 text-[#334155] text-sm leading-relaxed">&quot;{review.text}&quot;</p>
              <div className="mt-6 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-[#1e293b] text-sm">{review.name}</p>
                  <p className="text-[#94a3b8] text-xs">{review.location}</p>
                </div>
                <span className="text-[#94a3b8] text-xs">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
