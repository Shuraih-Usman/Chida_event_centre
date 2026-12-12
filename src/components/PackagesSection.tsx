"use client";

import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { PACKAGE_TIERS_DATA } from "@/data/mockVenueData";
import type { EventTypeOption } from "@/types/venue";

interface PackagesSectionProps {
  onSelectPackage?: (hallId: string, eventType: EventTypeOption) => void;
}

export function PackagesSection({ onSelectPackage }: PackagesSectionProps) {
  return (
    <section
      id="packages"
      className="bg-[#F8F7F4] py-16 sm:py-24 border-b border-[#E6E1D6]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A7414]">
            Curated Venue Packages
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0F172A]">
            Transparent Tiers for Every Scale of Celebration or Summit
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Select a venue tier to pre-configure your quote, or customize any
            combination of halls and hotel room blocks.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {PACKAGE_TIERS_DATA.map((tier) => {
            const isFeatured = Boolean(tier.featured);

            return (
              <div
                key={tier.id}
                className={`relative flex flex-col rounded-3xl p-7 sm:p-8 transition-all ${
                  isFeatured
                    ? "bg-[#0F172A] text-white border-2 border-[#D4AF37] shadow-2xl lg:-translate-y-2"
                    : "bg-white text-[#0F172A] border border-[#E6E1D6] shadow-xs hover:border-[#D4AF37]/70"
                }`}
              >
                {tier.badge && (
                  <div className="absolute -top-3.5 right-6 inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37] px-3.5 py-1 text-xs font-bold text-[#0F172A] shadow-sm">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{tier.badge}</span>
                  </div>
                )}

                <div>
                  <h3
                    className={`font-display text-2xl font-bold ${
                      isFeatured ? "text-white" : "text-[#0F172A]"
                    }`}
                  >
                    {tier.name}
                  </h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isFeatured ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {tier.tagline}
                  </p>
                </div>

                <div
                  className={`mt-6 pb-6 border-b ${
                    isFeatured ? "border-white/15" : "border-slate-100"
                  }`}
                >
                  <div
                    className={`font-display text-3xl sm:text-4xl font-bold ${
                      isFeatured ? "text-[#D4AF37]" : "text-[#0F172A]"
                    }`}
                  >
                    {tier.priceLabel}
                  </div>
                  <div
                    className={`mt-1 text-xs font-medium ${
                      isFeatured ? "text-slate-300" : "text-slate-500"
                    }`}
                  >
                    {tier.priceSubtext}
                  </div>
                </div>

                <ul className="mt-6 space-y-3 flex-1">
                  {tier.includes.map((item) => (
                    <li
                      key={item}
                      className={`flex items-start gap-2.5 text-sm ${
                        isFeatured ? "text-slate-200" : "text-slate-700"
                      }`}
                    >
                      <CheckCircle2
                        className={`h-4 w-4 shrink-0 mt-0.5 ${
                          isFeatured ? "text-[#D4AF37]" : "text-[#9A7414]"
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  {onSelectPackage ? (
                    <button
                      type="button"
                      onClick={() =>
                        onSelectPackage(
                          tier.recommendedHallId,
                          tier.defaultEventType
                        )
                      }
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-colors ${
                        isFeatured
                          ? "bg-[#D4AF37] text-[#0F172A] hover:bg-[#C59B27]"
                          : "bg-[#0F172A] text-white hover:bg-[#1E293B]"
                      }`}
                    >
                      <span>{tier.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <a
                      href={`/contact?hall=${tier.recommendedHallId}&type=${tier.defaultEventType}#booking`}
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-colors ${
                        isFeatured
                          ? "bg-[#D4AF37] text-[#0F172A] hover:bg-[#C59B27]"
                          : "bg-[#0F172A] text-white hover:bg-[#1E293B]"
                      }`}
                    >
                      <span>{tier.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
