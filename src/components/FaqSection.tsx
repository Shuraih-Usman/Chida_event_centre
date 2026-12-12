"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQ_DATA } from "@/data/mockVenueData";

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_DATA[0].id);

  return (
    <section
      id="faq"
      className="bg-[#F8F7F4] py-16 sm:py-24 border-y border-[#E6E1D6]"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E6E1D6] bg-white px-3.5 py-1 text-xs font-semibold text-[#9A7414] mb-3">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>Planner &amp; Organizer Guide</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A]">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Everything event planners, wedding families, and conference
            secretariats ask before booking.
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_DATA.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border bg-white transition-all ${
                  isOpen
                    ? "border-[#D4AF37] shadow-sm"
                    : "border-[#E6E1D6] hover:border-[#D4AF37]/60"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? "" : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#9A7414] block mb-1">
                      {faq.category}
                    </span>
                    <span className="font-display text-lg font-bold text-[#0F172A]">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#9A7414] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-0 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100 mt-1 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
