import { NextRequest, NextResponse } from "next/server";
import { calculateQuoteEstimate } from "@/services/venueService";
import type { BookingInquiry } from "@/types/venue";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<BookingInquiry>;

    if (!body.fullName || !body.phone || !body.email || !body.eventDate) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Missing required booking inquiry fields: fullName, phone, email, and eventDate are required.",
        },
        { status: 400 }
      );
    }

    const inquiry: BookingInquiry = {
      fullName: body.fullName.trim(),
      organization: body.organization?.trim(),
      phone: body.phone.trim(),
      email: body.email.trim(),
      eventType: body.eventType ?? "Conference",
      preferredHallId: body.preferredHallId ?? "recommend",
      guestCount: Number(body.guestCount) || 100,
      eventDate: body.eventDate,
      numberOfDays: Math.max(1, Number(body.numberOfDays) || 1),
      addOns: {
        hotelRoomBlock: Boolean(body.addOns?.hotelRoomBlock),
        inHouseCatering: Boolean(body.addOns?.inHouseCatering),
        avStagePackage: Boolean(body.addOns?.avStagePackage),
      },
      notes: body.notes?.trim(),
    };

    const estimate = calculateQuoteEstimate(inquiry);
    const suffix = Math.floor(1000 + Math.random() * 9000);
    const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, "");
    const referenceId = `CHIDA-${datePart}-${suffix}`;

    return NextResponse.json(
      {
        success: true,
        message: "Booking inquiry received by Chida Event Centre Events Desk.",
        data: {
          referenceId,
          ...estimate,
          status: "pending_confirmation",
          submittedAt: new Date().toISOString(),
        },
        meta: {
          source: "api",
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid JSON payload for booking inquiry.",
      },
      { status: 400 }
    );
  }
}
