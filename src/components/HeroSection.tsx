"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Hotel,
  Mail,
  MessageCircle,
  Phone,
  Route,
  Users,
  Zap,
} from "lucide-react";
import { VENUE_CONTACT_INFO } from "@/data/mockVenueData";
import { formatNaira } from "@/services/venueService";
import type { Hall } from "@/types/venue";

interface HeroSectionProps {
  halls: Hall[];
  onSelectHallForQuote: (hall: Hall) => void;
}

const BENEFITS = [
  {
    id: "capacity",
    icon: Users,
    title: "8,000+ Complex Capacity",
  },
  {
    id: "access",
    icon: Route,
    title: "Dual-Road Access",
  },
  {
    id: "power",
    icon: Zap,
    title: "24/7 Power & AC",
  },
  {
    id: "hotel",
    icon: Hotel,
    title: "210+ Hotel Suites",
  },
];

function shuffleHalls(items: Hall[]): Hall[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function HeroSection({ halls, onSelectHallForQuote }: HeroSectionProps) {
  const [activeBenefitId, setActiveBenefitId] = useState<string>("capacity");
  const [shuffledHalls, setShuffledHalls] = useState<Hall[]>(halls);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({
    rx: 0,
    ry: 0,
  });

  // Randomize hall order client-side on mount
  useEffect(() => {
    if (halls.length <= 1) return;
    const raf = window.requestAnimationFrame(() => {
      setShuffledHalls(shuffleHalls(halls));
      setActiveIndex(0);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [halls]);

  // Auto-cycle randomized halls
  useEffect(() => {
    if (isPaused || shuffledHalls.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % shuffledHalls.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused, shuffledHalls.length]);

  const total = shuffledHalls.length;
  const activeHall = shuffledHalls[activeIndex] ?? halls[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-y * 6).toFixed(2)),
      ry: Number((x * 8).toFixed(2)),
    });
  };

  const handlePointerLeave = () => {
    setIsPaused(false);
    setTilt({ rx: 0, ry: 0 });
  };

  // Compute signed circular offset for 3D depth positioning
  const getRelativeOffset = (idx: number): number => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#0B1120] via-[#0F172A] to-[#111827] text-white">
      {/* Subtle Top-Left & Bottom-Right Contour Line Accents */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 text-[#D4AF37]/[0.08]"
        fill="none"
      >
        {Array.from({ length: 10 }).map((_, idx) => (
          <circle
            key={idx}
            cx="120"
            cy="120"
            r={60 + idx * 24}
            stroke="currentColor"
            strokeWidth="1"
          />
        ))}
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        className="pointer-events-none absolute -bottom-24 -right-24 h-[420px] w-[420px] text-[#D4AF37]/[0.07]"
        fill="none"
      >
        {Array.from({ length: 12 }).map((_, idx) => (
          <ellipse
            key={idx}
            cx="260"
            cy="260"
            rx={70 + idx * 22}
            ry={45 + idx * 18}
            transform="rotate(-18 260 260)"
            stroke="currentColor"
            strokeWidth="1"
          />
        ))}
      </svg>

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 pt-8 pb-16 sm:pt-12 sm:pb-24">
        {/* Upper Eventify Hero Split with Wider 7-Col 3D Hall Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Wide 3D Perspective Multi-Hall Stage */}
          <div
            className="lg:col-span-7 perspective-stage relative"
            onMouseEnter={() => setIsPaused(true)}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
          >
            <div
              className="preserve-3d relative h-[380px] sm:h-[460px] lg:h-[500px] w-full transition-transform duration-300 ease-out"
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
            >
              {shuffledHalls.map((hall, idx) => {
                const offset = getRelativeOffset(idx);
                const isCurrent = offset === 0;
                const isPrev = offset === -1;
                const isNext = offset === 1;
                const isVisible = isCurrent || isPrev || isNext;

                if (!isVisible) return null;

                let cardTransform =
                  "translate3d(0, 0, 0) scale(1) rotateY(0deg)";
                let zIndex = 30;
                let opacity = 1;

                if (isPrev) {
                  cardTransform =
                    "translate3d(-7%, 12px, -90px) scale(0.9) rotateY(10deg)";
                  zIndex = 10;
                  opacity = 0.35;
                } else if (isNext) {
                  cardTransform =
                    "translate3d(7%, 12px, -90px) scale(0.9) rotateY(-10deg)";
                  zIndex = 20;
                  opacity = 0.45;
                }

                return (
                  <div
                    key={hall.id}
                    aria-hidden={!isCurrent}
                    style={{
                      transform: cardTransform,
                      zIndex,
                      opacity,
                    }}
                    className={`absolute inset-0 overflow-hidden rounded-none border transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isCurrent
                        ? "border-[#D4AF37]/55 shadow-[0_28px_70px_-15px_rgba(0,0,0,0.85)]"
                        : "border-white/10 pointer-events-none"
                    }`}
                  >
                    <Image
                      src={hall.image}
                      alt={`${hall.name} at Chida Event Centre Abuja`}
                      fill
                      priority={idx === 0}
                      className={`object-cover object-center ${
                        isCurrent ? "animate-kenburns" : ""
                      }`}
                      sizes="(max-width: 1024px) 100vw, 58vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0B1120]/85 via-[#0F172A]/20 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/35 to-transparent" />
                    {isCurrent && (
                      <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#D4AF37] via-[#F3DC8C] to-transparent" />
                    )}
                  </div>
                );
              })}

              {/* Top Bar Overlay Inside 3D Card */}
              {shuffledHalls.length > 1 && (
                <div className="absolute top-4 left-4 right-4 z-40 flex items-center justify-between">
                  <span className="border-l-2 border-[#D4AF37] bg-[#0F172A]/85 backdrop-blur-md px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F3DC8C]">
                    {activeIndex + 1} / {shuffledHalls.length} Halls
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous hall"
                      className="flex h-8 w-8 items-center justify-center border border-white/25 bg-[#0F172A]/80 backdrop-blur-md text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next hall"
                      className="flex h-8 w-8 items-center justify-center border border-white/25 bg-[#0F172A]/80 backdrop-blur-md text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Bottom Dynamic Hall Details Overlay */}
              {activeHall && (
                <div
                  key={activeHall.id}
                  className="absolute bottom-6 left-5 right-5 sm:left-7 sm:right-7 z-40 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
                >
                  <div className="max-w-lg space-y-2 border-l-2 border-[#D4AF37] pl-4">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#F3DC8C]">
                      <span>
                        {activeHall.capacities.theatre.toLocaleString()} Theatre
                      </span>
                      <span>•</span>
                      <span>
                        {activeHall.capacities.banquet.toLocaleString()} Banquet
                      </span>
                      <span>•</span>
                      <span>{formatNaira(activeHall.dailyRateNgn)}/day</span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-4xl font-bold text-white leading-tight">
                      {activeHall.name}
                    </h2>

                    <p className="text-xs sm:text-sm text-slate-200 line-clamp-1">
                      {activeHall.bestSuitedFor}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => onSelectHallForQuote(activeHall)}
                      className="inline-flex items-center justify-center rounded-full bg-[#D4AF37] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0F172A] shadow-lg hover:bg-[#C59B27] transition-colors"
                    >
                      Book Now
                    </button>
                    <Link
                      href={`/halls/${activeHall.slug}`}
                      className="inline-flex items-center justify-center rounded-full border border-white/40 bg-[#0F172A]/60 backdrop-blur-xs px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                    >
                      Specs
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Editorial Headline Column */}
          <div className="lg:col-span-5 lg:pl-4 flex flex-col justify-center">
            <h1 className="font-display text-3xl sm:text-5xl lg:text-[50px] font-bold tracking-tight text-white leading-[1.12]">
              Abuja’s Premier Destination for{" "}
              <span className="gold-gradient-text">Landmark Events</span>
            </h1>

            <p className="mt-5 text-sm sm:text-base text-slate-300 leading-relaxed max-w-lg">
              From 3,000-seat international conferences to 1,200-guest luxury
              weddings in the heart of Utako—backed by 15 versatile halls and
              Chida International Hotel.
            </p>

            <div className="mt-7">
              <Link
                href="/halls"
                className="inline-flex items-center gap-2.5 text-sm font-semibold text-white hover:text-[#D4AF37] transition-colors group"
              >
                <span>Explore all 15 halls</span>
                <ArrowRight className="h-4 w-4 text-[#D4AF37] transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Bottom-Right Mini Social / Quick Contact Row */}
            <div className="mt-10 lg:mt-16 flex items-center lg:justify-end gap-4 text-slate-400">
              <a
                href={VENUE_CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chida Event Centre Instagram"
                className="hover:text-[#D4AF37] transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href={`https://wa.me/${VENUE_CONTACT_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Booking Desk"
                className="hover:text-[#D4AF37] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={`tel:${VENUE_CONTACT_INFO.primaryPhoneE164}`}
                aria-label="Call Booking Desk"
                className="hover:text-[#D4AF37] transition-colors"
              >
                <Phone className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${VENUE_CONTACT_INFO.email}`}
                aria-label="Email Booking Desk"
                className="hover:text-[#D4AF37] transition-colors"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Lower Connected Band: WHO WE ARE + 4-Tile Benefits Grid */}
        <div className="mt-16 sm:mt-24 pt-10 border-t border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: WHO WE ARE */}
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white">
              Who We Are
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              An extension of{" "}
              <strong className="text-white">
                {VENUE_CONTACT_INFO.parentBrand}
              </strong>{" "}
              (Est. 2003), Chida Event Centre brings monumental ballroom scale,
              transparent published rates, and 24-hour Abuja hospitality
              together inside one secure Utako compound.
            </p>
            <div className="pt-1">
              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B88E22] px-7 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0F172A] shadow-md shadow-[#D4AF37]/20 hover:brightness-110 transition-all"
              >
                About Us
              </Link>
            </div>
          </div>

          {/* Right: Benefits of Choosing Chida (4-Tile Connected Strip) */}
          <div className="lg:col-span-7">
            <h3 className="font-display text-lg sm:text-xl font-semibold text-white mb-5">
              Benefits of Choosing Chida
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 border border-white/15 bg-[#0F172A]/60">
              {BENEFITS.map((item, idx) => {
                const Icon = item.icon;
                const isActive = activeBenefitId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveBenefitId(item.id)}
                    onMouseEnter={() => setActiveBenefitId(item.id)}
                    className={`p-5 sm:p-6 text-center flex flex-col items-center justify-center gap-3 transition-all ${
                      idx > 0 ? "border-l border-white/15" : ""
                    } ${idx >= 2 ? "border-t sm:border-t-0 border-white/15" : ""} ${
                      isActive
                        ? "bg-gradient-to-b from-[#D4AF37]/30 via-[#C59B27]/15 to-[#0F172A] text-white"
                        : "hover:bg-white/[0.04] text-slate-200"
                    }`}
                  >
                    <Icon
                      className={`h-7 w-7 stroke-[1.5] ${
                        isActive ? "text-[#F3DC8C]" : "text-slate-300"
                      }`}
                    />
                    <span className="text-xs font-semibold leading-snug">
                      {item.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
