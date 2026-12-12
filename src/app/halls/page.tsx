import type { Metadata } from "next";
import { FloatingWhatsAppButton } from "@/components/FloatingWhatsAppButton";
import { HallsDirectoryClient } from "@/components/HallsDirectoryClient";
import { LocationFooter } from "@/components/LocationFooter";
import { Navbar } from "@/components/Navbar";
import { PageHeroHeader } from "@/components/PageHeroHeader";
import { getHalls } from "@/services/venueService";

export const metadata: Metadata = {
  title: "Halls, Capacities & Rates | Chida Event Centre, Utako Abuja",
  description:
    "Compare all 15 halls at Chida Event Centre Utako—from the 3,000-seat Main Auditorium and 1,000-guest Banquet Hall to Executive Syndicate Rooms.",
};

async function getCachedHalls() {
  "use cache";
  return getHalls();
}

export default async function HallsPage() {
  const hallsResponse = await getCachedHalls();

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageHeroHeader
          eyebrow="Complete Venue Directory"
          title="15 Versatile Halls & Transparent Published Rates"
          description="Filter by Theatre, Banquet, or Classroom seating, inspect full technical specifications, or compare every room in our master capacity matrix."
          breadcrumbLabel="Halls & Rates"
        />
        <HallsDirectoryClient halls={hallsResponse.data} />
      </main>
      <LocationFooter showMapSection={false} />
      <FloatingWhatsAppButton />
    </>
  );
}
