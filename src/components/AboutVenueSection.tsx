import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle2, Route } from "lucide-react";
import { VENUE_CONTACT_INFO } from "@/data/mockVenueData";

export function AboutVenueSection() {
  const pillars = [
    "15 dedicated halls & syndicate rooms from 30 to 3,000 seats",
    "Front & rear dual-road access via P.O.W. Mafemi Crescent & Solomon Lar Way",
    "Multi-level passenger lifts, escalators, and wide accessibility walkways",
    "Direct connection to 210+ luxury rooms & suites at Chida International Hotel",
  ];

  return (
    <section className="bg-white py-16 sm:py-24 border-b border-[#E6E1D6]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Eventify Photo Collage */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4 items-center">
              <div className="col-span-7 relative aspect-[4/5] overflow-hidden border border-[#E6E1D6] shadow-md">
                <Image
                  src="/images/banquet-wedding.jpg"
                  alt="Luxury crystal chandelier ballroom at Chida Event Centre"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 60vw, 30vw"
                />
              </div>
              <div className="col-span-5 space-y-4">
                <div className="rounded-2xl bg-[#0F172A] text-white p-5 border border-[#D4AF37]/40 shadow-lg">
                  <Award className="h-6 w-6 text-[#D4AF37] mb-2" />
                  <div className="font-display text-2xl font-bold text-white">
                    22+ Years
                  </div>
                  <div className="text-xs text-slate-300 mt-1">
                    Abuja Hospitality Legacy since Nov 27, 2003
                  </div>
                </div>
                <div className="relative aspect-[4/4] overflow-hidden border border-[#E6E1D6] shadow-md">
                  <Image
                    src="/images/conference-hall.jpg"
                    alt="Executive conference hall at Chida Event Centre Utako"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 40vw, 20vw"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Narrative Column */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A7414]">
              About Chida Event Centre
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0F172A] leading-tight">
              Architectural Prestige Built for Abuja’s Most Consequential Events
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              An extension of{" "}
              <strong className="text-[#0F172A]">
                {VENUE_CONTACT_INFO.parentBrand}
              </strong>{" "}
              (Chairman: {VENUE_CONTACT_INFO.chairman}), Chida Event Centre
              combines monumental ballroom scale with boutique executive
              precision—giving event planners direct access to transparent rates
              and turnkey hospitality in central Utako.
            </p>

            <ul className="mt-6 space-y-3">
              {pillars.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm sm:text-base text-slate-700"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#9A7414] mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1E293B] transition-colors"
              >
                <span>Explore Our Heritage &amp; Complex</span>
                <ArrowRight className="h-4 w-4 text-[#D4AF37]" />
              </Link>
              <Link
                href="/contact#location"
                className="inline-flex items-center gap-2 rounded-full border border-[#E6E1D6] bg-[#F8F7F4] px-5 py-3 text-sm font-semibold text-[#0F172A] hover:border-[#D4AF37] transition-colors"
              >
                <Route className="h-4 w-4 text-[#9A7414]" />
                <span>Dual-Road Utako Map</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
