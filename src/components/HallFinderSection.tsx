"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Expand,
  LayoutGrid,
  Sparkles,
  Table2,
  X,
} from "lucide-react";
import { formatNaira } from "@/services/venueService";
import type {
  GuestRangeFilter,
  Hall,
  HallCategory,
  SeatingStyle,
} from "@/types/venue";

interface HallFinderSectionProps {
  halls: Hall[];
  selectedHallId: string;
  onSelectHallForQuote: (hall: Hall) => void;
  onRequestCustomQuote: () => void;
  limitToFeaturedByDefault?: boolean;
}

const GUEST_RANGES: { id: GuestRangeFilter; label: string }[] = [
  { id: "all", label: "All Sizes" },
  { id: "under-100", label: "< 100" },
  { id: "100-500", label: "100 – 500" },
  { id: "500-1500", label: "500 – 1,500" },
  { id: "1500-plus", label: "1,500+" },
];

const SEATING_STYLES: { id: SeatingStyle; label: string }[] = [
  { id: "theatre", label: "Theatre" },
  { id: "banquet", label: "Banquet" },
  { id: "classroom", label: "Classroom" },
];

type TileVariant = "hero" | "wide" | "tall" | "compact";

// Responsive span classes: 4-col zero-gap mosaic on lg, clean 2-col full rows on sm
const VARIANT_CLASSES: Record<TileVariant, string> = {
  hero: "sm:col-span-2 lg:col-span-2 lg:row-span-2",
  wide: "sm:col-span-2 lg:col-span-2 lg:row-span-1",
  tall: "sm:col-span-1 lg:col-span-1 lg:row-span-2",
  compact: "sm:col-span-1 lg:col-span-1 lg:row-span-1",
};

// Verified 4x4 (16-cell) zero-gap templates for 9 cards
const NINE_CARD_TEMPLATES: TileVariant[][] = [
  // Template A: Top-left 2x2 hero + top-right 2x1 wide + right-side 1x2 talls
  [
    "hero",
    "wide",
    "tall",
    "compact",
    "compact",
    "compact",
    "tall",
    "wide",
    "compact",
  ],
  // Template B: Left 1x2 tall + top-right 2x2 hero + lower wide strips
  [
    "tall",
    "compact",
    "hero",
    "compact",
    "wide",
    "tall",
    "compact",
    "wide",
    "compact",
  ],
  // Template C: Top wide + right tall + bottom-left 2x2 hero
  [
    "wide",
    "compact",
    "tall",
    "compact",
    "wide",
    "hero",
    "tall",
    "compact",
    "compact",
  ],
];

// Verified 4x6 (24-cell) zero-gap template for 15 cards
const FIFTEEN_CARD_TEMPLATE: TileVariant[] = [
  "hero",
  "wide",
  "tall",
  "compact",
  "compact",
  "compact",
  "tall",
  "compact",
  "compact",
  "compact",
  "tall",
  "compact",
  "wide",
  "compact",
  "wide",
];

function getZeroGapVariant(
  index: number,
  total: number,
  templateSeed: number
): TileVariant {
  if (total === 9) {
    const template =
      NINE_CARD_TEMPLATES[templateSeed % NINE_CARD_TEMPLATES.length];
    return template[index] ?? "compact";
  }
  if (total === 15) {
    return FIFTEEN_CARD_TEMPLATE[index] ?? "compact";
  }
  // Exact zero-gap layouts for filtered counts in a 4-column grid
  if (total === 1) return "wide";
  if (total === 2) return "wide";
  if (total === 3) return index === 0 ? "wide" : "compact";
  if (total === 5) return index === 0 ? "hero" : "compact";
  if (total === 6) return index < 2 ? "wide" : "compact";
  if (total === 7) return index === 0 ? "wide" : "compact";
  if (total === 10) return index === 0 || index === 5 ? "wide" : "compact";
  if (total === 11) return index === 0 ? "wide" : "compact";
  if (total === 13) return index === 0 ? "hero" : "compact";
  if (total === 14) return index === 0 || index === 1 ? "wide" : "compact";
  return "compact";
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function HallFinderSection({
  halls,
  selectedHallId,
  onSelectHallForQuote,
  onRequestCustomQuote,
  limitToFeaturedByDefault = false,
}: HallFinderSectionProps) {
  const [guestRange, setGuestRange] = useState<GuestRangeFilter>("all");
  const [seatingStyle, setSeatingStyle] = useState<SeatingStyle>("theatre");
  const [categoryFilter, setCategoryFilter] = useState<"all" | HallCategory>(
    "all"
  );
  const [viewMode, setViewMode] = useState<"cards" | "matrix">("cards");
  const [showAllOnHome, setShowAllOnHome] = useState(false);

  const [orderedHalls, setOrderedHalls] = useState<Hall[]>(halls);
  const [templateSeed, setTemplateSeed] = useState<number>(0);

  // Slide preview lightbox state (index inside displayedHalls)
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  // Randomize hall sequence and mosaic template client-side on mount
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setOrderedHalls(shuffleArray(halls));
      setTemplateSeed(Math.floor(Math.random() * NINE_CARD_TEMPLATES.length));
    });
    return () => window.cancelAnimationFrame(raf);
  }, [halls]);

  const filteredHalls = useMemo(() => {
    return orderedHalls.filter((hall) => {
      if (categoryFilter !== "all" && hall.category !== categoryFilter) {
        return false;
      }
      const capacity = hall.capacities[seatingStyle];
      switch (guestRange) {
        case "under-100":
          return capacity < 100;
        case "100-500":
          return capacity >= 100 && capacity <= 500;
        case "500-1500":
          return capacity > 500 && capacity <= 1500;
        case "1500-plus":
          return capacity > 1500;
        default:
          return true;
      }
    });
  }, [orderedHalls, categoryFilter, guestRange, seatingStyle]);

  const hasActiveFilters =
    guestRange !== "all" || categoryFilter !== "all" || viewMode === "matrix";

  const displayedHalls =
    limitToFeaturedByDefault && !showAllOnHome && !hasActiveFilters
      ? filteredHalls.slice(0, 9)
      : filteredHalls;

  const seatingLabel =
    SEATING_STYLES.find((s) => s.id === seatingStyle)?.label ?? "Theatre";

  const activePreviewHall =
    previewIndex !== null ? displayedHalls[previewIndex] ?? null : null;

  const handleNextSlide = useCallback(() => {
    if (displayedHalls.length === 0) return;
    setPreviewIndex((prev) =>
      prev === null ? 0 : (prev + 1) % displayedHalls.length
    );
  }, [displayedHalls.length]);

  const handlePrevSlide = useCallback(() => {
    if (displayedHalls.length === 0) return;
    setPreviewIndex((prev) =>
      prev === null
        ? 0
        : (prev - 1 + displayedHalls.length) % displayedHalls.length
    );
  }, [displayedHalls.length]);

  // Keyboard navigation when slide preview is open
  useEffect(() => {
    if (previewIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPreviewIndex(null);
      } else if (e.key === "ArrowRight") {
        handleNextSlide();
      } else if (e.key === "ArrowLeft") {
        handlePrevSlide();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewIndex, handleNextSlide, handlePrevSlide]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        handleNextSlide();
      } else {
        handlePrevSlide();
      }
    }
    touchStartX.current = null;
  };

  return (
    <section
      id="halls"
      className="bg-[#F8F7F4] py-16 sm:py-24 border-b border-[#E6E1D6]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Clean Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A7414]">
              Spaces &amp; Published Rates
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0F172A]">
              Explore Our 15 Event Halls
            </h2>
          </div>

          <div className="inline-flex self-start rounded-full border border-[#E6E1D6] bg-white p-1">
            <button
              type="button"
              onClick={() => setViewMode("cards")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                viewMode === "cards"
                  ? "bg-[#0F172A] text-white"
                  : "text-slate-600 hover:text-[#0F172A]"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Gallery Grid</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("matrix")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                viewMode === "matrix"
                  ? "bg-[#0F172A] text-white"
                  : "text-slate-600 hover:text-[#0F172A]"
              }`}
            >
              <Table2 className="h-3.5 w-3.5" />
              <span>Rate Matrix</span>
            </button>
          </div>
        </div>

        {/* Streamlined Filter Strip */}
        <div className="rounded-2xl border border-[#E6E1D6] bg-white p-4 sm:p-5 mb-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 mr-1">
              Layout:
            </span>
            <div className="inline-flex rounded-full bg-[#F8F7F4] p-1 border border-[#E6E1D6]">
              {SEATING_STYLES.map((style) => (
                <button
                  key={style.id}
                  type="button"
                  onClick={() => setSeatingStyle(style.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    seatingStyle === style.id
                      ? "bg-[#0F172A] text-white"
                      : "text-slate-600 hover:text-[#0F172A]"
                  }`}
                >
                  {style.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {GUEST_RANGES.map((range) => (
              <button
                key={range.id}
                type="button"
                onClick={() => setGuestRange(range.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors ${
                  guestRange === range.id
                    ? "bg-[#D4AF37] border-[#C59B27] text-[#0F172A]"
                    : "bg-white border-slate-200 text-slate-600 hover:border-[#D4AF37]"
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            {[
              { id: "all", label: "All" },
              { id: "flagship", label: "Flagship" },
              { id: "executive", label: "Executive" },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() =>
                  setCategoryFilter(cat.id as "all" | HallCategory)
                }
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  categoryFilter === cat.id
                    ? "bg-[#0F172A] text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {displayedHalls.length === 0 ? (
          <div className="border border-dashed border-[#D4AF37] bg-white p-10 text-center">
            <p className="font-display text-xl font-semibold text-[#0F172A]">
              No hall matches that exact {seatingLabel.toLowerCase()} filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setGuestRange("all");
                setCategoryFilter("all");
              }}
              className="mt-4 rounded-full bg-[#0F172A] px-5 py-2.5 text-xs font-semibold text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : viewMode === "cards" ? (
          /* Zero-Gap Sharp Architectural Mosaic Grid (9 Cards by default, 15 full) */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 grid-flow-dense auto-rows-[220px] sm:auto-rows-[215px] lg:auto-rows-[230px] gap-2.5 sm:gap-3">
            {displayedHalls.map((hall, idx) => {
              const isSelected = selectedHallId === hall.id;
              const primaryCapacity = hall.capacities[seatingStyle];
              const variant = getZeroGapVariant(
                idx,
                displayedHalls.length,
                templateSeed
              );
              const spanClasses = VARIANT_CLASSES[variant];
              const isLargeTile = variant === "hero";

              return (
                <article
                  key={hall.id}
                  onClick={() => setPreviewIndex(idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setPreviewIndex(idx);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Preview ${hall.name} gallery slide`}
                  className={`group cursor-pointer relative overflow-hidden rounded-none bg-[#0F172A] border transition-all duration-500 ease-out hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37] ${spanClasses} ${
                    isSelected
                      ? "border-[#D4AF37] ring-2 ring-[#D4AF37] shadow-xl"
                      : "border-[#D9D2C5] hover:border-[#D4AF37]"
                  }`}
                >
                  {/* Full-Bleed Sharp Image */}
                  <Image
                    src={hall.image}
                    alt={`${hall.name} at Chida Event Centre`}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 35vw"
                  />

                  {/* Modern Dark Atmospheric Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090E1A]/95 via-[#0F172A]/25 to-transparent transition-opacity duration-300 group-hover:via-[#0F172A]/35" />

                  {/* Animated Top Gold Hairline Accent on Hover */}
                  <div className="absolute top-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#D4AF37] to-[#F3DC8C] transition-all duration-500 group-hover:w-full" />

                  {/* Top-Right Quick Actions (stopPropagation so tapping image opens slide preview) */}
                  <div className="absolute top-3 right-3 z-10 flex items-center gap-1">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectHallForQuote(hall);
                      }}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] transition-all shadow-md ${
                        isSelected
                          ? "bg-[#D4AF37] text-[#0F172A]"
                          : "bg-[#0F172A]/85 backdrop-blur-md text-white border border-white/25 hover:bg-[#D4AF37] hover:text-[#0F172A] hover:border-[#D4AF37]"
                      }`}
                    >
                      {isSelected && <Check className="h-3 w-3" />}
                      <span>{isSelected ? "Selected" : "Book"}</span>
                    </button>

                    <span
                      aria-hidden="true"
                      className="flex h-[28px] w-[28px] items-center justify-center bg-[#0F172A]/85 backdrop-blur-md border border-white/25 text-white group-hover:border-[#D4AF37] group-hover:text-[#D4AF37] transition-colors"
                    >
                      <Expand className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  {/* Bottom-Left Sharp Editorial Caption */}
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex flex-col justify-end">
                    <div className="border-l-2 border-[#D4AF37] pl-3 transition-transform duration-300 group-hover:-translate-y-0.5">
                      <h3
                        className={`font-display font-bold text-white leading-tight group-hover:text-[#F3DC8C] transition-colors ${
                          isLargeTile ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"
                        }`}
                      >
                        {hall.name}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-x-2 text-[10px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#D4AF37]">
                        <span>
                          {primaryCapacity.toLocaleString()} {seatingLabel}
                        </span>
                        <span className="text-white/40">•</span>
                        <span>{formatNaira(hall.dailyRateNgn)}/day</span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* Clean Comparison Table */
          <div className="overflow-hidden border border-[#E6E1D6] bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#0F172A] text-white text-xs uppercase tracking-wider">
                    <th className="py-4 px-5 font-semibold">Hall</th>
                    <th className="py-4 px-4 font-semibold text-right">
                      Theatre
                    </th>
                    <th className="py-4 px-4 font-semibold text-right">
                      Banquet
                    </th>
                    <th className="py-4 px-4 font-semibold text-right">
                      Classroom
                    </th>
                    <th className="py-4 px-4 font-semibold text-right">
                      Daily Rate
                    </th>
                    <th className="py-4 px-5 font-semibold text-right">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredHalls.map((hall) => (
                    <tr
                      key={hall.id}
                      className="hover:bg-[#F8F7F4]/80 transition-colors"
                    >
                      <td className="py-3.5 px-5 font-semibold text-[#0F172A]">
                        <Link
                          href={`/halls/${hall.slug}`}
                          className="hover:text-[#9A7414]"
                        >
                          {hall.name}
                        </Link>
                      </td>
                      <td className="py-3.5 px-4 text-right tabular-nums text-slate-700">
                        {hall.capacities.theatre.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-4 text-right tabular-nums text-slate-700">
                        {hall.capacities.banquet.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-4 text-right tabular-nums text-slate-700">
                        {hall.capacities.classroom.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-4 text-right font-bold text-[#0F172A] whitespace-nowrap">
                        {formatNaira(hall.dailyRateNgn)}
                      </td>
                      <td className="py-3.5 px-5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onSelectHallForQuote(hall)}
                          className="rounded-full bg-[#0F172A] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#D4AF37] hover:text-[#0F172A] transition-colors"
                        >
                          Select
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Home View All Toggle & Custom Quote Strip */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#0F172A] text-white px-6 py-5 border border-[#D4AF37]/30">
          <div className="flex items-center gap-3 text-sm">
            <Sparkles className="h-5 w-5 text-[#D4AF37] shrink-0" />
            <span>
              <strong>10% Multi-Day Discount</strong> on 2+ day events &amp;
              custom complex buyouts.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {limitToFeaturedByDefault && !showAllOnHome && !hasActiveFilters && (
              <button
                type="button"
                onClick={() => setShowAllOnHome(true)}
                className="rounded-full border border-white/25 px-4 py-2 text-xs font-semibold text-white hover:border-[#D4AF37]"
              >
                Show All {halls.length} Halls
              </button>
            )}
            <button
              type="button"
              onClick={onRequestCustomQuote}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37] px-5 py-2 text-xs sm:text-sm font-semibold text-[#0F172A] hover:bg-[#C59B27]"
            >
              <span>Request Custom Quote</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-Screen Touch & Keyboard Slide Preview Modal */}
      {activePreviewHall && previewIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="slide-preview-title"
          onClick={() => setPreviewIndex(null)}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#090E1A]/95 backdrop-blur-md text-white"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between px-4 sm:px-8 py-4 border-b border-white/10"
          >
            <div className="flex items-center gap-3">
              <span className="border-l-2 border-[#D4AF37] pl-3 text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
                {previewIndex + 1} / {displayedHalls.length}
              </span>
              <span className="text-xs text-slate-300 hidden sm:inline">
                {activePreviewHall.floorLocation}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setPreviewIndex(null)}
              aria-label="Close slide preview"
              className="flex h-10 w-10 items-center justify-center border border-white/20 bg-white/5 text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Center Swipeable Slide Area */}
          <div
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative flex-1 flex items-center justify-center px-3 sm:px-14 py-4 overflow-hidden"
          >
            {/* Prev Arrow */}
            <button
              type="button"
              onClick={handlePrevSlide}
              aria-label="Previous hall image"
              className="absolute left-3 sm:left-6 z-20 flex h-11 w-11 items-center justify-center border border-white/25 bg-[#0F172A]/85 text-white hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0F172A] transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Horizontal Sliding Hall Carousel Track */}
            <div className="relative w-full max-w-6xl h-full max-h-[65vh] border border-[#D4AF37]/40 bg-[#0F172A] overflow-hidden shadow-2xl">
              <div
                className="flex h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: `translate3d(-${previewIndex * 100}%, 0, 0)`,
                }}
              >
                {displayedHalls.map((hall, idx) => {
                  const isActiveSlide = idx === previewIndex;
                  return (
                    <div
                      key={hall.id}
                      aria-hidden={!isActiveSlide}
                      className="relative h-full w-full shrink-0 overflow-hidden"
                    >
                      <Image
                        src={hall.image}
                        alt={`${hall.name} full preview`}
                        fill
                        priority={isActiveSlide}
                        className={`object-cover transition-transform duration-700 ease-out ${
                          isActiveSlide ? "scale-100" : "scale-105 opacity-75"
                        }`}
                        sizes="100vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#090E1A]/95 via-[#0F172A]/20 to-transparent" />
                    </div>
                  );
                })}
              </div>

              {/* Animated Overlaid Hall Summary */}
              <div
                key={activePreviewHall.id}
                className="animate-caption-in absolute bottom-0 inset-x-0 p-5 sm:p-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 z-10"
              >
                <div className="border-l-2 border-[#D4AF37] pl-4 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#D4AF37]">
                    <span>
                      Theatre:{" "}
                      {activePreviewHall.capacities.theatre.toLocaleString()}
                    </span>
                    <span>•</span>
                    <span>
                      Banquet:{" "}
                      {activePreviewHall.capacities.banquet.toLocaleString()}
                    </span>
                    <span>•</span>
                    <span>
                      Classroom:{" "}
                      {activePreviewHall.capacities.classroom.toLocaleString()}
                    </span>
                  </div>
                  <h3
                    id="slide-preview-title"
                    className="font-display text-2xl sm:text-4xl font-bold text-white"
                  >
                    {activePreviewHall.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-200 max-w-2xl">
                    {activePreviewHall.bestSuitedFor}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <div className="px-4 py-2 bg-[#0F172A]/85 border border-white/20 text-sm font-bold text-[#F3DC8C]">
                    {formatNaira(activePreviewHall.dailyRateNgn)} / day
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const hall = activePreviewHall;
                      setPreviewIndex(null);
                      onSelectHallForQuote(hall);
                    }}
                    className="inline-flex items-center gap-2 bg-[#D4AF37] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0F172A] hover:bg-[#C59B27] transition-colors"
                  >
                    <span>Book This Hall</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <Link
                    href={`/halls/${activePreviewHall.slug}`}
                    onClick={() => setPreviewIndex(null)}
                    className="inline-flex items-center gap-1.5 border border-white/35 bg-[#0F172A]/75 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                  >
                    <span>Full Specs</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Next Arrow */}
            <button
              type="button"
              onClick={handleNextSlide}
              aria-label="Next hall image"
              className="absolute right-3 sm:right-6 z-20 flex h-11 w-11 items-center justify-center border border-white/25 bg-[#0F172A]/85 text-white hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0F172A] transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Bottom Thumbnail Strip */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="border-t border-white/10 px-4 sm:px-8 py-3 overflow-x-auto"
          >
            <div className="flex items-center justify-start sm:justify-center gap-2 min-w-max mx-auto">
              {displayedHalls.map((hall, idx) => {
                const isActive = idx === previewIndex;
                return (
                  <button
                    key={hall.id}
                    type="button"
                    onClick={() => setPreviewIndex(idx)}
                    aria-label={`Jump to ${hall.name}`}
                    className={`relative h-12 w-20 overflow-hidden border transition-all ${
                      isActive
                        ? "border-[#D4AF37] ring-2 ring-[#D4AF37] opacity-100 scale-105"
                        : "border-white/20 opacity-50 hover:opacity-90"
                    }`}
                  >
                    <Image
                      src={hall.image}
                      alt={hall.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
