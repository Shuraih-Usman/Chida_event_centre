"use client";

import { useState } from "react";
import { AmenitiesHotelSection } from "@/components/AmenitiesHotelSection";
import { BookingQuoteSection } from "@/components/BookingQuoteSection";
import { EventTypesSection } from "@/components/EventTypesSection";
import { FloatingWhatsAppButton } from "@/components/FloatingWhatsAppButton";
import { HallFinderSection } from "@/components/HallFinderSection";
import { HeroSection } from "@/components/HeroSection";
import { LocationFooter } from "@/components/LocationFooter";
import { Navbar } from "@/components/Navbar";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import type { BookingAddOns, EventTypeOption, Hall } from "@/types/venue";

interface ChidaEventCentreClientProps {
  halls: Hall[];
}

export function ChidaEventCentreClient({
  halls,
}: ChidaEventCentreClientProps) {
  const [selectedHallId, setSelectedHallId] = useState<string>("recommend");
  const [selectedEventType, setSelectedEventType] =
    useState<EventTypeOption>("Conference");
  const [numberOfDays, setNumberOfDays] = useState<number>(1);
  const [addOns, setAddOns] = useState<BookingAddOns>({
    hotelRoomBlock: false,
    inHouseCatering: false,
    avStagePackage: false,
  });

  const scrollToBooking = () => {
    const el = document.getElementById("booking");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSelectHallForQuote = (hall: Hall) => {
    setSelectedHallId(hall.id);
    if (hall.eventTypes.length > 0) {
      setSelectedEventType(hall.eventTypes[0]);
    }
    scrollToBooking();
  };

  const handleRequestCustomQuote = () => {
    setNumberOfDays((prev) => (prev < 2 ? 2 : prev));
    scrollToBooking();
  };

  const handleSelectEventType = (eventType: EventTypeOption) => {
    setSelectedEventType(eventType);
    scrollToBooking();
  };

  const handleAddHotelBlockToQuote = () => {
    setAddOns((prev) => ({ ...prev, hotelRoomBlock: true }));
    scrollToBooking();
  };

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection
          halls={halls}
          onSelectHallForQuote={handleSelectHallForQuote}
        />
        <HallFinderSection
          halls={halls}
          selectedHallId={selectedHallId}
          onSelectHallForQuote={handleSelectHallForQuote}
          onRequestCustomQuote={handleRequestCustomQuote}
          limitToFeaturedByDefault={true}
        />
        <EventTypesSection onSelectEventType={handleSelectEventType} />
        <AmenitiesHotelSection
          onAddHotelBlockToQuote={handleAddHotelBlockToQuote}
        />
        <TestimonialsSection />
        <BookingQuoteSection
          halls={halls}
          selectedHallId={selectedHallId}
          onChangeSelectedHallId={setSelectedHallId}
          selectedEventType={selectedEventType}
          onChangeEventType={setSelectedEventType}
          numberOfDays={numberOfDays}
          onChangeNumberOfDays={setNumberOfDays}
          addOns={addOns}
          onChangeAddOns={setAddOns}
        />
      </main>
      <LocationFooter />
      <FloatingWhatsAppButton />
    </>
  );
}
