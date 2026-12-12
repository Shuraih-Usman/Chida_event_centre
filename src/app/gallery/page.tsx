import type { Metadata } from "next";
import { FaqSection } from "@/components/FaqSection";
import { FloatingWhatsAppButton } from "@/components/FloatingWhatsAppButton";
import { GallerySection } from "@/components/GallerySection";
import { LocationFooter } from "@/components/LocationFooter";
import { Navbar } from "@/components/Navbar";
import { PageHeroHeader } from "@/components/PageHeroHeader";

export const metadata: Metadata = {
  title: "Venue Gallery & FAQ | Chida Event Centre, Utako Abuja",
  description:
    "Step inside Chida Event Centre’s chandelier-lit auditoriums, wedding ballrooms, conference theatres, and adjacent Utako hotel complex.",
};

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageHeroHeader
          eyebrow="Visual Architecture & Answers"
          title="Inside Chida Event Centre & Complex"
          description="Preview our grand ballrooms, summit auditoriums, and penthouse spaces—and find answers to common planning and logistics questions."
          breadcrumbLabel="Gallery"
        />
        <GallerySection />
        <FaqSection />
      </main>
      <LocationFooter showMapSection={false} />
      <FloatingWhatsAppButton />
    </>
  );
}
