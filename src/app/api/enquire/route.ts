import { NextResponse } from "next/server";
import { getBookingsCollection, isMongoConfigured } from "@/lib/mongodb";
import type { BookingStatus } from "@/types/booking";

interface EnquirePayload {
  coupleName?: string;
  email?: string;
  countryCode?: string;
  phone?: string;
  eventType?: string;
  customEventType?: string;
  venue?: string;
  dates?: string;
  guestCount?: string;
  referralSource?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as EnquirePayload;

    const coupleName = body.coupleName?.trim() || "";
    const email = body.email?.trim() || "";
    const countryCode = body.countryCode?.trim() || "+91";
    const phone = body.phone?.trim() || "";
    const eventType = body.eventType?.trim() || "Wedding";
    const customEventType = body.customEventType?.trim() || "";
    const venue = body.venue?.trim() || "";
    const dates = body.dates?.trim() || "";
    const guestCount = body.guestCount?.trim() || "100 – 250";
    const referralSource = body.referralSource?.trim() || "Website";
    const message = body.message?.trim() || "";

    if (!coupleName) {
      return NextResponse.json(
        { ok: false, error: "Couple name is required." },
        { status: 400 }
      );
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "A valid email address is required." },
        { status: 400 }
      );
    }

    if (!phone || phone.replace(/\D/g, "").length < 7) {
      return NextResponse.json(
        { ok: false, error: "A valid phone number is required." },
        { status: 400 }
      );
    }

    if (!isMongoConfigured()) {
      return NextResponse.json(
        {
          ok: true,
          persisted: false,
          message:
            "Enquiry validated in preview mode (MONGODB_URI not configured yet).",
        },
        { status: 201 }
      );
    }

    const now = new Date().toISOString();
    const collection = await getBookingsCollection();

    const result = await collection.insertOne({
      coupleName,
      email,
      countryCode,
      phone,
      eventType:
        eventType === "Other" && customEventType ? customEventType : eventType,
      customEventType,
      venue,
      dates,
      guestCount,
      referralSource,
      message,
      status: "new" satisfies BookingStatus,
      notes: "",
      createdAt: now,
      updatedAt: now,
    });

    return NextResponse.json(
      {
        ok: true,
        persisted: true,
        id: result.insertedId.toString(),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/enquire error:", error);
    return NextResponse.json(
      { ok: false, error: "Unable to submit enquiry right now." },
      { status: 500 }
    );
  }
}
