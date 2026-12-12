"use client";

import { useState } from "react";
import { BookingQuoteSection } from "@/components/BookingQuoteSection";
import { HallFinderSection } from "@/components/HallFinderSection";
import type { BookingAddOns, EventTypeOption, Hall } from "@/types/venue";

interface HallsDirectoryClientProps {
  halls: Hall[];
}

export function HallsDirectoryClient({ halls }: HallsDirectoryClientProps) {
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

  return (
    <>
      <HallFinderSection
        halls={halls}
        selectedHallId={selectedHallId}
        onSelectHallForQuote={handleSelectHallForQuote}
        onRequestCustomQuote={handleRequestCustomQuote}
      />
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
    </>
  );
}
