"use client";

import { useState } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import { GALLERY_ITEMS_DATA } from "@/data/mockVenueData";
import type { GalleryItem } from "@/types/venue";

const GALLERY_FILTERS: ("All" | GalleryItem["category"])[] = [
  "All",
  "Auditorium & Galas",
  "Weddings",
  "Conferences",
  "Hotel & Penthouse",
];

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<
    "All" | GalleryItem["category"]
  >("All");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    activeFilter === "All"
      ? GALLERY_ITEMS_DATA
      : GALLERY_ITEMS_DATA.filter((item) => item.category === activeFilter);

  return (
    <section id="gallery" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A7414]">
              Architectural Showcase &amp; Past Moments
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0F172A]">
              Inside Chida Event Centre &amp; Hotel Complex
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Explore our chandelier-lit ballrooms, diplomatic conference
              auditoriums, and rooftop penthouse spaces across Utako.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {GALLERY_FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors border ${
                    active
                      ? "bg-[#0F172A] border-[#0F172A] text-white"
                      : "bg-[#F8F7F4] border-[#E6E1D6] text-slate-700 hover:border-[#D4AF37]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Eventify Bento Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {visibleItems.map((item, idx) => {
            const isWide =
              activeFilter === "All"
                ? item.span === "wide"
                : idx % 2 === 0 && visibleItems.length > 1;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className={`group relative overflow-hidden border border-[#E6E1D6] bg-[#0F172A] text-left min-h-[280px] sm:min-h-[340px] ${
                  isWide ? "md:col-span-7" : "md:col-span-5"
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 55vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/25 to-transparent" />
                <div className="absolute top-0 left-0 h-[2px] w-0 bg-[#D4AF37] transition-all duration-500 group-hover:w-full" />

                <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center bg-black/55 text-white border border-white/25 opacity-90 group-hover:bg-[#D4AF37] group-hover:text-[#0F172A] transition-colors">
                  <Maximize2 className="h-4 w-4" />
                </div>

                <div className="absolute bottom-5 left-5 right-5 text-white border-l-2 border-[#D4AF37] pl-3">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#D4AF37] mb-1">
                    {item.hallName}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-200 line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/85 backdrop-blur-xs p-4"
        >
          <div className="relative w-full max-w-3xl overflow-hidden bg-[#0F172A] text-white border border-[#D4AF37]/40 shadow-2xl">
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close gallery preview"
              className="absolute top-4 right-4 z-10 rounded-full bg-black/60 p-2 text-white hover:bg-black/80"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-[16/9] w-full">
              <Image
                src={lightboxItem.image}
                alt={lightboxItem.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 768px"
              />
            </div>
            <div className="p-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                {lightboxItem.hallName} • {lightboxItem.category}
              </span>
              <h3
                id="lightbox-title"
                className="font-display text-2xl font-bold mt-1"
              >
                {lightboxItem.title}
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                {lightboxItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
