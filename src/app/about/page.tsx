import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, Building2, Clock, Hotel, ShieldCheck } from "lucide-react";
import { AboutVenueSection } from "@/components/AboutVenueSection";
import { AmenitiesHotelSectionWrapper } from "@/components/AmenitiesHotelSectionWrapper";
import { FloatingWhatsAppButton } from "@/components/FloatingWhatsAppButton";
import { LocationFooter } from "@/components/LocationFooter";
import { Navbar } from "@/components/Navbar";
import { PageHeroHeader } from "@/components/PageHeroHeader";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { VENUE_CONTACT_INFO } from "@/data/mockVenueData";

export const metadata: Metadata = {
  title: "About & Heritage | Chida Event Centre, Utako Abuja",
  description:
    "Discover the heritage of Chida Event Centre and Chida International Hotel in Utako, Abuja—established November 27, 2003 under Chairman Chief Sir Gabriel Agada.",
};

export default function AboutPage() {
  const milestones = [
    {
      icon: Award,
      title: `Established ${VENUE_CONTACT_INFO.establishedDate}`,
      text: `Founded as part of ${VENUE_CONTACT_INFO.parentBrand} under Chairman ${VENUE_CONTACT_INFO.chairman}, setting a benchmark for Nigerian hospitality.`,
    },
    {
      icon: Building2,
      title: "8,000+ Complex Capacity",
      text: "Engineered with 15 versatile halls, U-shaped galleries, lifts, escalators, and dual-road Utako entry and exit.",
    },
    {
      icon: Hotel,
      title: "210+ Adjacent Hotel Suites",
      text: "Seamless accommodation for conference delegates and wedding guests across Presidential, Royal, Ambassadorial, and Executive Plus rooms.",
    },
    {
      icon: ShieldCheck,
      title: "24-Hour Turnkey Operations",
      text: "Industrial standby generators, central air conditioning, dedicated water treatment, and 24/7 uniformed security.",
    },
  ];

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageHeroHeader
          eyebrow="Our Heritage & Complex"
          title="Over Two Decades of Landmark Abuja Hospitality"
          description="An architectural extension of Chida International Hotel, purpose-built for international summits, grand weddings, and diplomatic gatherings in central Utako."
          breadcrumbLabel="About"
        />

        <AboutVenueSection />

        {/* Key Milestones Grid */}
        <section className="bg-[#F8F7F4] py-16 sm:py-20 border-b border-[#E6E1D6]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A7414]">
                The Chida Standard
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0F172A]">
                Why Abuja’s Top Organizers Choose Chida
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {milestones.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#E6E1D6] bg-white p-6 shadow-xs"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F172A] text-[#D4AF37] mb-4">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white border border-[#E6E1D6] p-6">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-[#9A7414]" />
                <span className="text-sm font-semibold text-[#0F172A]">
                  {VENUE_CONTACT_INFO.operatingHours} — Private site inspections
                  available daily in Utako.
                </span>
              </div>
              <Link
                href="/contact#booking"
                className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-[#C59B27]"
              >
                <span>Schedule Walkthrough</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <AmenitiesHotelSectionWrapper />
        <TestimonialsSection />
      </main>
      <LocationFooter showMapSection={false} />
      <FloatingWhatsAppButton />
    </>
  );
}
