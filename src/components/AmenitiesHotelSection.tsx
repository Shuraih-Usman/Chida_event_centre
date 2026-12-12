import Image from "next/image";
import {
  Armchair,
  ArrowRight,
  Building2,
  Hotel,
  Mic2,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";
import { AMENITIES_DATA } from "@/data/mockVenueData";
import type { Amenity } from "@/types/venue";

interface AmenitiesHotelSectionProps {
  onAddHotelBlockToQuote: () => void;
}

const ICON_MAP: Record<Amenity["iconName"], typeof Users> = {
  Users,
  Building2,
  Zap,
  Mic2,
  Armchair,
  ShieldCheck,
};

export function AmenitiesHotelSection({
  onAddHotelBlockToQuote,
}: AmenitiesHotelSectionProps) {
  return (
    <section
      id="amenities"
      className="bg-[#0F172A] text-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
            Facilities &amp; Adjacent Hotel
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
            All-In-One Utako Destination
          </h2>
        </div>

        {/* Clean 6-item Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {AMENITIES_DATA.map((amenity) => {
            const Icon = ICON_MAP[amenity.iconName];
            return (
              <div
                key={amenity.id}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#D4AF37] mb-4">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  {amenity.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                  {amenity.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Streamlined Hotel Banner */}
        <div className="border border-[#D4AF37]/40 bg-[#1E293B]/60 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
              <Hotel className="h-4 w-4" />
              <span>Chida International Hotel • 210+ Rooms</span>
            </div>
            <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-white">
              Discounted Delegate Room Blocks Next Door
            </h3>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              Accommodate speakers and wedding guests steps from every hall
              across Presidential, Royal, Ambassadorial, and Executive Plus
              suites—plus ECOWAS Restaurant and Upper Room dining.
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={onAddHotelBlockToQuote}
                className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#0F172A] hover:bg-[#C59B27] transition-colors"
              >
                <span>Add Hotel Block to Quote</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="relative lg:col-span-5 min-h-[240px]">
            <Image
              src="/images/hotel-penthouse.jpg"
              alt="Chida International Hotel Utako Abuja"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
