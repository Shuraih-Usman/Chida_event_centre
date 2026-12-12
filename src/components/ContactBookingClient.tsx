"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { BookingQuoteSection } from "@/components/BookingQuoteSection";
import type { BookingAddOns, EventTypeOption, Hall } from "@/types/venue";

interface ContactBookingClientProps {
  halls: Hall[];
}

const VALID_EVENT_TYPES: EventTypeOption[] = [
  "Wedding",
  "Conference",
  "Gala",
  "Concert",
  "Seminar",
  "Other",
];

export function ContactBookingClient({ halls }: ContactBookingClientProps) {
  const searchParams = useSearchParams();
  const initialHallParam = searchParams.get("hall");
  const initialTypeParam = searchParams.get("type") as EventTypeOption | null;
  const initialHotelBlock = searchParams.get("hotelBlock") === "1";

  const [selectedHallId, setSelectedHallId] = useState<string>(() => {
    if (
      initialHallParam &&
      halls.some((hall) => hall.id === initialHallParam)
    ) {
      return initialHallParam;
    }
    return "recommend";
  });

  const [selectedEventType, setSelectedEventType] = useState<EventTypeOption>(
    () =>
      initialTypeParam && VALID_EVENT_TYPES.includes(initialTypeParam)
        ? initialTypeParam
        : "Conference"
  );

  const [numberOfDays, setNumberOfDays] = useState<number>(1);
  const [addOns, setAddOns] = useState<BookingAddOns>({
    hotelRoomBlock: initialHotelBlock,
    inHouseCatering: false,
    avStagePackage: false,
  });

  return (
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
  );
}
