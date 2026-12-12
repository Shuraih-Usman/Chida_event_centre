import { Suspense } from "react";
import type { Metadata } from "next";
import { ContactBookingClient } from "@/components/ContactBookingClient";
import { FloatingWhatsAppButton } from "@/components/FloatingWhatsAppButton";
import { LocationFooter } from "@/components/LocationFooter";
import { Navbar } from "@/components/Navbar";
import { PageHeroHeader } from "@/components/PageHeroHeader";
import { getHalls } from "@/services/venueService";

export const metadata: Metadata = {
  title: "Book a Hall & Contact Us | Chida Event Centre, Utako Abuja",
  description:
    "Check live hall availability, calculate an instant event quote, or connect directly with Chida Event Centre’s 24/7 Utako Events Desk on WhatsApp.",
};

async function getCachedHalls() {
  "use cache";
  return getHalls();
}

export default async function ContactPage() {
  const hallsResponse = await getCachedHalls();

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageHeroHeader
          eyebrow="24/7 Direct Booking & Inspection Desk"
          title="Reserve Your Date in Utako, Abuja"
          description="Complete the instant quote calculator below, verify date availability, or message our Utako booking desk directly on WhatsApp."
          breadcrumbLabel="Contact & Booking"
        />
        <Suspense
          fallback={
            <div className="py-16 text-center text-sm text-slate-500">
              Loading instant quote calculator...
            </div>
          }
        >
          <ContactBookingClient halls={hallsResponse.data} />
        </Suspense>
      </main>
      <LocationFooter showMapSection={true} />
      <FloatingWhatsAppButton />
    </>
  );
}
