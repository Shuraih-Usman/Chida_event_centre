import type { Metadata } from "next";
import { FloatingWhatsAppButton } from "@/components/FloatingWhatsAppButton";
import { LocationFooter } from "@/components/LocationFooter";
import { Navbar } from "@/components/Navbar";
import { PackagesPageClient } from "@/components/PackagesPageClient";
import { PageHeroHeader } from "@/components/PageHeroHeader";

export const metadata: Metadata = {
  title: "Event Packages & Tiers | Chida Event Centre, Utako Abuja",
  description:
    "Explore transparent venue packages for weddings, corporate summits, multi-day conferences, and executive retreats at Chida Event Centre Abuja.",
};

export default function PackagesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageHeroHeader
          eyebrow="Curated Venue & Hospitality Tiers"
          title="Tailored Packages for Weddings, Summits & Galas"
          description="Select from turnkey hall tiers or build a custom multi-hall buyout paired with Chida International Hotel room blocks and ECOWAS Restaurant catering."
          breadcrumbLabel="Packages"
        />
        <PackagesPageClient />
      </main>
      <LocationFooter showMapSection={false} />
      <FloatingWhatsAppButton />
    </>
  );
}
