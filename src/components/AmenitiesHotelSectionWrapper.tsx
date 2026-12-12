"use client";

import { useRouter } from "next/navigation";
import { AmenitiesHotelSection } from "@/components/AmenitiesHotelSection";

export function AmenitiesHotelSectionWrapper() {
  const router = useRouter();

  return (
    <AmenitiesHotelSection
      onAddHotelBlockToQuote={() =>
        router.push("/contact?hotelBlock=1#booking")
      }
    />
  );
}
