import { NextRequest, NextResponse } from "next/server";
import { HALLS_DATA } from "@/data/mockVenueData";
import type { SeatingStyle } from "@/types/venue";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const minCapacityParam = searchParams.get("minCapacity");
  const seating = (searchParams.get("seating") as SeatingStyle) || "theatre";

  let halls = [...HALLS_DATA];

  if (category === "flagship" || category === "executive") {
    halls = halls.filter((hall) => hall.category === category);
  }

  if (minCapacityParam) {
    const minCapacity = Number(minCapacityParam);
    if (!Number.isNaN(minCapacity) && minCapacity > 0) {
      halls = halls.filter(
        (hall) => (hall.capacities[seating] ?? hall.capacities.theatre) >= minCapacity
      );
    }
  }

  return NextResponse.json({
    success: true,
    data: halls,
    meta: {
      total: halls.length,
      source: "api",
    },
  });
}
