import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Building,
  CheckCircle2,
  MessageCircle,
  Users,
} from "lucide-react";
import { FloatingWhatsAppButton } from "@/components/FloatingWhatsAppButton";
import { LocationFooter } from "@/components/LocationFooter";
import { Navbar } from "@/components/Navbar";
import { HALLS_DATA, VENUE_CONTACT_INFO } from "@/data/mockVenueData";
import { formatNaira, getHallBySlug } from "@/services/venueService";

async function getCachedHallBySlug(slug: string) {
  "use cache";
  return getHallBySlug(slug);
}

export function generateStaticParams() {
  return HALLS_DATA.map((hall) => ({ slug: hall.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const response = await getCachedHallBySlug(slug);
  const hall = response.data;

  if (!hall) {
    return {
      title: "Hall Not Found | Chida Event Centre",
    };
  }

  return {
    title: `${hall.name} | Chida Event Centre, Utako Abuja`,
    description: `${hall.name} — Theatre: ${hall.capacities.theatre}, Banquet: ${hall.capacities.banquet}, Classroom: ${hall.capacities.classroom}. Published rate: ${formatNaira(hall.dailyRateNgn)}/day. ${hall.bestSuitedFor}.`,
  };
}

export default async function HallDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const response = await getCachedHallBySlug(slug);
  const hall = response.data;

  if (!hall) {
    notFound();
  }

  const relatedHalls = HALLS_DATA.filter((item) => item.id !== hall.id).slice(
    0,
    3
  );

  const whatsappUrl = `https://wa.me/${
    VENUE_CONTACT_INFO.whatsappNumber
  }?text=${encodeURIComponent(
    `Hello Chida Event Centre Desk, I would like to check availability and book *${hall.name}* (${formatNaira(hall.dailyRateNgn)}/day).`
  )}`;

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#F8F7F4]">
        {/* Hall Hero Banner */}
        <section className="relative bg-[#0F172A] text-white border-b border-[#D4AF37]/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <Link
              href="/halls"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#F3DC8C] hover:text-white mb-6"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to All 15 Halls</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/15 px-3.5 py-1 text-xs font-semibold text-[#F3DC8C]">
                  <Building className="h-3.5 w-3.5" />
                  <span>{hall.floorLocation}</span>
                </div>

                <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
                  {hall.name}
                </h1>

                <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                  {hall.description}
                </p>

                <div className="flex flex-wrap items-baseline gap-3 pt-2">
                  <span className="font-display text-3xl sm:text-4xl font-bold text-[#D4AF37]">
                    {formatNaira(hall.dailyRateNgn)}
                  </span>
                  <span className="text-sm text-slate-300">
                    Published Daily Rack Rate (10% off for 2+ days)
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Link
                    href={`/contact?hall=${hall.id}&type=${hall.eventTypes[0] ?? "Conference"}#booking`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-6 py-3.5 text-sm font-semibold text-[#0F172A] hover:bg-[#C59B27] transition-colors"
                  >
                    <span>Book {hall.name} Now</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D4AF37]" />
                    <span>Inquire via WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#D4AF37]/50 shadow-2xl">
                  <Image
                    src={hall.image}
                    alt={`${hall.name} at Chida Event Centre Abuja`}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Capacities & Specs */}
        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
            {/* Capacity Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  label: "Theatre Capacity",
                  value: hall.capacities.theatre,
                  hint: "Conferences, conventions & keynote seating",
                },
                {
                  label: "Banquet Capacity",
                  value: hall.capacities.banquet,
                  hint: "Round-table weddings, dinners & awards",
                },
                {
                  label: "Classroom Capacity",
                  value: hall.capacities.classroom,
                  hint: "Workshops, executive trainings & exams",
                },
              ].map((cap) => (
                <div
                  key={cap.label}
                  className="rounded-2xl border border-[#E6E1D6] bg-white p-6 shadow-xs"
                >
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#9A7414]">
                    <span>{cap.label}</span>
                    <Users className="h-4 w-4" />
                  </div>
                  <div className="mt-2 font-display text-4xl font-bold text-[#0F172A]">
                    {cap.value.toLocaleString()}
                  </div>
                  <div className="mt-1 text-xs text-slate-500">{cap.hint}</div>
                </div>
              ))}
            </div>

            {/* Best Suited For & Included Amenities */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-6 rounded-3xl border border-[#E6E1D6] bg-white p-7 sm:p-8">
                <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                  Best Suited For
                </h2>
                <p className="mt-3 text-base text-slate-700 leading-relaxed">
                  {hall.bestSuitedFor}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {hall.eventTypes.map((type) => (
                    <span
                      key={type}
                      className="rounded-full bg-[#F8F7F4] border border-[#E6E1D6] px-3.5 py-1.5 text-xs font-semibold text-[#0F172A]"
                    >
                      {type}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 rounded-3xl border border-[#E6E1D6] bg-white p-7 sm:p-8">
                <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                  Included Hall Features
                </h2>
                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {hall.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#9A7414] mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Other Spaces */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
                  Explore Other Chida Complex Spaces
                </h2>
                <Link
                  href="/halls"
                  className="text-sm font-semibold text-[#9A7414] hover:underline"
                >
                  View all 15 halls
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedHalls.map((other) => (
                  <Link
                    key={other.id}
                    href={`/halls/${other.slug}`}
                    className="group border border-[#E6E1D6] bg-white overflow-hidden hover:border-[#D4AF37] transition-all"
                  >
                    <div className="relative h-40 w-full">
                      <Image
                        src={other.image}
                        alt={other.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                    <div className="p-5">
                      <div className="font-display text-xl font-bold text-[#0F172A]">
                        {other.name}
                      </div>
                      <div className="mt-1 text-xs text-slate-500">
                        Theatre: {other.capacities.theatre.toLocaleString()} •{" "}
                        {formatNaira(other.dailyRateNgn)}/day
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <LocationFooter showMapSection={false} />
      <FloatingWhatsAppButton />
    </>
  );
}
