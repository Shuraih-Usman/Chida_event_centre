import { HALLS_DATA } from "@/data/mockVenueData";
import type {
  ApiResponse,
  AvailabilityCheckResult,
  BookingInquiry,
  BookingQuoteResponse,
  Hall,
} from "@/types/venue";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "");

function simulateNetworkLatency(ms = 140): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function formatNaira(amount: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function calculateQuoteEstimate(inquiry: BookingInquiry): {
  hallId: string;
  hallName: string;
  baseHallRateNgn: number;
  numberOfDays: number;
  multiDayDiscountApplied: boolean;
  discountAmountNgn: number;
  addOnsEstimateNgn: number;
  estimatedTotalNgn: number;
} {
  const days = Math.max(1, Number(inquiry.numberOfDays) || 1);
  let selectedHall: Hall | undefined;

  if (inquiry.preferredHallId && inquiry.preferredHallId !== "recommend") {
    selectedHall = HALLS_DATA.find((h) => h.id === inquiry.preferredHallId);
  }

  if (!selectedHall) {
    const guests = Math.max(1, Number(inquiry.guestCount) || 100);
    const sortedByTheatre = [...HALLS_DATA].sort(
      (a, b) => a.capacities.theatre - b.capacities.theatre
    );
    selectedHall =
      sortedByTheatre.find((h) => h.capacities.theatre >= guests) ??
      HALLS_DATA[0];
  }

  const baseHallRateNgn = selectedHall.dailyRateNgn;
  const grossHallTotal = baseHallRateNgn * days;

  // Multi-day corporate/wedding discount: 10% off hall rate for 2+ days
  const multiDayDiscountApplied = days >= 2;
  const discountAmountNgn = multiDayDiscountApplied
    ? Math.round(grossHallTotal * 0.1)
    : 0;

  let addOnsEstimateNgn = 0;
  if (inquiry.addOns.avStagePackage) {
    addOnsEstimateNgn += 350000 * days;
  }
  if (inquiry.addOns.inHouseCatering) {
    const guests = Math.max(20, Number(inquiry.guestCount) || 100);
    addOnsEstimateNgn += guests * 15000 * days;
  }
  if (inquiry.addOns.hotelRoomBlock) {
    // Indicative 10-room starter block deposit estimate
    addOnsEstimateNgn += 750000 * days;
  }

  const estimatedTotalNgn =
    grossHallTotal - discountAmountNgn + addOnsEstimateNgn;

  return {
    hallId: selectedHall.id,
    hallName: selectedHall.name,
    baseHallRateNgn,
    numberOfDays: days,
    multiDayDiscountApplied,
    discountAmountNgn,
    addOnsEstimateNgn,
    estimatedTotalNgn,
  };
}

export async function getHalls(): Promise<ApiResponse<Hall[]>> {
  if (API_BASE_URL) {
    const res = await fetch(`${API_BASE_URL}/halls`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) {
      throw new Error(`Failed to fetch halls: ${res.status}`);
    }
    return res.json();
  }

  await simulateNetworkLatency(80);
  return {
    success: true,
    data: HALLS_DATA,
    meta: {
      total: HALLS_DATA.length,
      source: "mock",
    },
  };
}

export async function getHallBySlug(
  slug: string
): Promise<ApiResponse<Hall | null>> {
  if (API_BASE_URL) {
    const res = await fetch(`${API_BASE_URL}/halls/${encodeURIComponent(slug)}`, {
      next: { revalidate: 60 },
    });
    if (res.status === 404) {
      return { success: false, data: null, message: "Hall not found" };
    }
    if (!res.ok) {
      throw new Error(`Failed to fetch hall: ${res.status}`);
    }
    return res.json();
  }

  await simulateNetworkLatency(60);
  const hall = HALLS_DATA.find((item) => item.slug === slug) ?? null;
  return {
    success: Boolean(hall),
    data: hall,
    message: hall ? undefined : "Hall not found",
    meta: {
      source: "mock",
    },
  };
}

export async function checkDateAvailability(
  date: string,
  hallId: string
): Promise<ApiResponse<AvailabilityCheckResult>> {
  if (API_BASE_URL) {
    const params = new URLSearchParams({ date, hallId });
    const res = await fetch(
      `${API_BASE_URL}/halls/availability?${params.toString()}`
    );
    if (!res.ok) {
      throw new Error(`Failed to check availability: ${res.status}`);
    }
    return res.json();
  }

  await simulateNetworkLatency(180);
  const hall =
    HALLS_DATA.find((h) => h.id === hallId) ?? HALLS_DATA[0];

  const selectedDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (Number.isNaN(selectedDate.getTime()) || selectedDate < today) {
    return {
      success: false,
      data: {
        date,
        hallId: hall.id,
        hallName: hall.name,
        available: false,
        statusMessage: "Please select an upcoming future date.",
      },
      meta: { source: "mock" },
    };
  }

  return {
    success: true,
    data: {
      date,
      hallId: hall.id,
      hallName: hall.name,
      available: true,
      statusMessage: `${hall.name} is provisionally open on ${date}. Submit below to lock a 48-hour courtesy hold.`,
      note: "Peak weekend dates in Abuja fill quickly—instant desk verification via +234 810 071 8883.",
    },
    meta: { source: "mock" },
  };
}

export async function submitBookingInquiry(
  inquiry: BookingInquiry
): Promise<ApiResponse<BookingQuoteResponse>> {
  if (API_BASE_URL) {
    const res = await fetch(`${API_BASE_URL}/inquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(inquiry),
    });
    if (!res.ok) {
      throw new Error(`Failed to submit inquiry: ${res.status}`);
    }
    return res.json();
  }

  await simulateNetworkLatency(250);
  const estimate = calculateQuoteEstimate(inquiry);
  const suffix = Math.floor(1000 + Math.random() * 9000);
  const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, "");
  const referenceId = `CHIDA-${datePart}-${suffix}`;

  return {
    success: true,
    message:
      "Your booking inquiry has been logged. Our Utako Events Desk will confirm availability shortly.",
    data: {
      referenceId,
      ...estimate,
      status: "pending_confirmation",
      submittedAt: new Date().toISOString(),
    },
    meta: {
      source: "mock",
    },
  };
}
