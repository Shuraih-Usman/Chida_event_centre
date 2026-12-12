import { MapPin, Quote, Star } from "lucide-react";
import { TESTIMONIALS_DATA, VENUE_CONTACT_INFO } from "@/data/mockVenueData";

export function TestimonialsSection() {
  const proximityHighlights = [
    { label: "Jabi Lake Mall", time: "5 mins" },
    { label: "Central Business District", time: "10 mins" },
    { label: "Abuja Int’l Airport", time: "30 mins" },
  ];

  return (
    <section
      id="reviews"
      className="bg-[#F8F7F4] py-16 sm:py-24 border-b border-[#E6E1D6]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A7414]">
              Verified Reviews
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0F172A]">
              Rated {VENUE_CONTACT_INFO.googleRating}★ by{" "}
              {VENUE_CONTACT_INFO.googleReviewCountLabel} Guests
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#E6E1D6] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] self-start">
            <div className="flex items-center gap-0.5 text-[#D4AF37]">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className="h-3.5 w-3.5 fill-[#D4AF37] text-[#D4AF37]"
                />
              ))}
            </div>
            <span>Google Verified</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS_DATA.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E6E1D6] bg-white p-6"
            >
              <div>
                <Quote className="h-5 w-5 text-[#D4AF37] mb-3" />
                <p className="text-sm text-slate-700 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100">
                <div className="font-semibold text-sm text-[#0F172A]">
                  {item.author}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">{item.role}</div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-[#E6E1D6] bg-white px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
            <MapPin className="h-4 w-4 text-[#9A7414]" />
            <span>Central Utako Connectivity</span>
          </div>
          <div className="flex flex-wrap gap-6 text-xs sm:text-sm">
            {proximityHighlights.map((spot) => (
              <div key={spot.label} className="text-slate-600">
                <strong className="text-[#0F172A]">{spot.time}</strong> to{" "}
                {spot.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
