"use client";

import { useRouter } from "next/navigation";
import { EventTypesSection } from "@/components/EventTypesSection";
import { PackagesSection } from "@/components/PackagesSection";
import type { EventTypeOption } from "@/types/venue";

export function PackagesPageClient() {
  const router = useRouter();

  const handleSelectPackage = (hallId: string, eventType: EventTypeOption) => {
    const params = new URLSearchParams({
      hall: hallId,
      type: eventType,
    });
    if (hallId === "main-auditorium") {
      params.set("hotelBlock", "1");
    }
    router.push(`/contact?${params.toString()}#booking`);
  };

  const handleSelectEventType = (eventType: EventTypeOption) => {
    router.push(`/contact?type=${encodeURIComponent(eventType)}#booking`);
  };

  return (
    <>
      <PackagesSection onSelectPackage={handleSelectPackage} />
      <EventTypesSection onSelectEventType={handleSelectEventType} />
    </>
  );
}
