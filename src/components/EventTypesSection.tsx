"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { EVENT_SHOWCASE_DATA } from "@/data/mockVenueData";
import type { EventTypeOption } from "@/types/venue";

interface EventTypesSectionProps {
  onSelectEventType: (eventType: EventTypeOption) => void;
}

export function EventTypesSection({
  onSelectEventType,
}: EventTypesSectionProps) {
  const [activeId, setActiveId] = useState(EVENT_SHOWCASE_DATA[0].id);

  const activeCategory =
    EVENT_SHOWCASE_DATA.find((cat) => cat.id === activeId) ??
    EVENT_SHOWCASE_DATA[0];

  return (
    <section id="events" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A7414]">
              Tailored Occasions
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0F172A]">
              Designed for Every Gathering
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {EVENT_SHOWCASE_DATA.map((category) => {
              const active = category.id === activeCategory.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveId(category.id)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors border ${
                    active
                      ? "bg-[#0F172A] border-[#0F172A] text-white"
                      : "bg-[#F8F7F4] border-[#E6E1D6] text-slate-700 hover:border-[#D4AF37]"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden border border-[#E6E1D6] bg-[#F8F7F4]">
          <div className="relative lg:col-span-6 min-h-[260px] sm:min-h-[360px]">
            <Image
              src={activeCategory.image}
              alt={activeCategory.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
              {activeCategory.title}
            </h3>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {activeCategory.description}
            </p>

            <ul className="mt-5 space-y-2.5">
              {activeCategory.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#0F172A]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#9A7414] mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <button
                type="button"
                onClick={() =>
                  onSelectEventType(activeCategory.defaultEventType)
                }
                className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#0F172A] hover:bg-[#C59B27] transition-colors"
              >
                <span>Inquire for {activeCategory.defaultEventType}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
