import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { getBookingsCollection, isMongoConfigured } from "@/lib/mongodb";
import type {
  BookingCounts,
  BookingEnquiry,
  BookingStatus,
} from "@/types/booking";

const VALID_STATUSES: BookingStatus[] = [
  "new",
  "contacted",
  "booked",
  "archived",
];

function isAuthorizedStudioRequest(request: Request): boolean {
  const userId = request.headers.get("x-studio-user-id")?.trim();
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");

  if (!userId) return false;

  // Ensure same-origin studio requests when Origin header is present
  if (origin && host) {
    try {
      const originHost = new URL(origin).host;
      if (originHost !== host) return false;
    } catch {
      return false;
    }
  }

  return true;
}

export async function GET(request: Request) {
  if (!isAuthorizedStudioRequest(request)) {
    return NextResponse.json(
      { error: "Unauthorized. Sign in to /studio to view bookings." },
      { status: 401 }
    );
  }

  if (!isMongoConfigured()) {
    const emptyCounts: BookingCounts = {
      all: 0,
      new: 0,
      contacted: 0,
      booked: 0,
      archived: 0,
    };
    return NextResponse.json({
      configured: false,
      bookings: [],
      counts: emptyCounts,
    });
  }

  try {
    const { searchParams } = new URL(request.url);
    const statusFilter = searchParams.get("status")?.trim() || "all";
    const queryText = searchParams.get("q")?.trim() || "";

    const collection = await getBookingsCollection();
    const allDocs = await collection
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    const allBookings: BookingEnquiry[] = allDocs.map((doc) => ({
      _id: doc._id.toString(),
      coupleName: String(doc.coupleName ?? ""),
      email: String(doc.email ?? ""),
      countryCode: String(doc.countryCode ?? "+91"),
      phone: String(doc.phone ?? ""),
      eventType: String(doc.eventType ?? "Wedding"),
      customEventType: doc.customEventType
        ? String(doc.customEventType)
        : undefined,
      venue: String(doc.venue ?? ""),
      dates: String(doc.dates ?? ""),
      guestCount: String(doc.guestCount ?? ""),
      referralSource: String(doc.referralSource ?? ""),
      message: String(doc.message ?? ""),
      status: VALID_STATUSES.includes(doc.status as BookingStatus)
        ? (doc.status as BookingStatus)
        : "new",
      notes: String(doc.notes ?? ""),
      createdAt: String(doc.createdAt ?? new Date().toISOString()),
      updatedAt: String(doc.updatedAt ?? new Date().toISOString()),
    }));

    const counts: BookingCounts = {
      all: allBookings.length,
      new: allBookings.filter((b) => b.status === "new").length,
      contacted: allBookings.filter((b) => b.status === "contacted").length,
      booked: allBookings.filter((b) => b.status === "booked").length,
      archived: allBookings.filter((b) => b.status === "archived").length,
    };

    const filtered = allBookings.filter((booking) => {
      if (
        statusFilter !== "all" &&
        VALID_STATUSES.includes(statusFilter as BookingStatus) &&
        booking.status !== statusFilter
      ) {
        return false;
      }

      if (queryText) {
        const needle = queryText.toLowerCase();
        const haystack = [
          booking.coupleName,
          booking.email,
          booking.phone,
          booking.venue,
          booking.dates,
          booking.eventType,
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(needle);
      }

      return true;
    });

    return NextResponse.json({
      configured: true,
      bookings: filtered,
      counts,
    });
  } catch (error) {
    console.error("GET /api/bookings error:", error);
    return NextResponse.json(
      { error: "Failed to load bookings from MongoDB." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  if (!isAuthorizedStudioRequest(request)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  if (!isMongoConfigured()) {
    return NextResponse.json(
      { error: "MongoDB is not configured yet." },
      { status: 400 }
    );
  }

  try {
    const body = (await request.json()) as {
      id?: string;
      status?: BookingStatus;
      notes?: string;
    };

    if (!body.id || !ObjectId.isValid(body.id)) {
      return NextResponse.json(
        { error: "Valid booking ID is required." },
        { status: 400 }
      );
    }

    const updates: Record<string, string> = {
      updatedAt: new Date().toISOString(),
    };

    if (body.status && VALID_STATUSES.includes(body.status)) {
      updates.status = body.status;
    }

    if (typeof body.notes === "string") {
      updates.notes = body.notes;
    }

    const collection = await getBookingsCollection();
    const result = await collection.updateOne(
      { _id: new ObjectId(body.id) },
      { $set: updates }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { error: "Booking not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("PATCH /api/bookings error:", error);
    return NextResponse.json(
      { error: "Failed to update booking." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  if (!isAuthorizedStudioRequest(request)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  if (!isMongoConfigured()) {
    return NextResponse.json(
      { error: "MongoDB is not configured yet." },
      { status: 400 }
    );
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id")?.trim();

    if (!id || !ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: "Valid booking ID is required." },
        { status: 400 }
      );
    }

    const collection = await getBookingsCollection();
    const result = await collection.deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { error: "Booking not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/bookings error:", error);
    return NextResponse.json(
      { error: "Failed to delete booking." },
      { status: 500 }
    );
  }
}
