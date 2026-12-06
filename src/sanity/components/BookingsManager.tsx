"use client";

import { useCallback, useEffect, useState } from "react";
import { useCurrentUser } from "sanity";
import {
  Calendar,
  Check,
  Database,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  Search,
  Trash2,
  Users,
} from "lucide-react";
import type {
  BookingCounts,
  BookingEnquiry,
  BookingStatus,
} from "@/types/booking";

const STATUS_LABELS: Record<BookingStatus, string> = {
  new: "New",
  contacted: "Contacted",
  booked: "Booked",
  archived: "Archived",
};

const STATUS_BADGE_CLASSES: Record<BookingStatus, string> = {
  new: "border-[#9a7653] bg-[#9a7653] text-white",
  contacted: "border-[#eae4dc] bg-[#faf8f5] text-[#1a1816]",
  booked: "border-[#1a1816] bg-[#1a1816] text-white",
  archived: "border-[#eae4dc] bg-white text-[#8b8279]",
};

export function BookingsManager() {
  const currentUser = useCurrentUser();

  const [bookings, setBookings] = useState<BookingEnquiry[]>([]);
  const [counts, setCounts] = useState<BookingCounts>({
    all: 0,
    new: 0,
    contacted: 0,
    booked: 0,
    archived: 0,
  });
  const [configured, setConfigured] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [statusFilter, setStatusFilter] = useState<BookingStatus | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [notesDraft, setNotesDraft] = useState("");
  const [savingId, setSavingId] = useState<string | null>(null);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const fetchBookings = useCallback(async () => {
    if (!currentUser?.id) return;

    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();
      if (statusFilter !== "all") params.set("status", statusFilter);
      if (searchQuery.trim()) params.set("q", searchQuery.trim());

      const response = await fetch(`/api/bookings?${params.toString()}`, {
        headers: {
          "x-studio-user-id": currentUser.id,
        },
        cache: "no-store",
      });

      const data = (await response.json()) as {
        configured?: boolean;
        bookings?: BookingEnquiry[];
        counts?: BookingCounts;
        error?: string;
      };

      if (!response.ok) {
        setError(data.error || "Failed to load bookings.");
        return;
      }

      setConfigured(Boolean(data.configured));
      const list = data.bookings ?? [];
      setBookings(list);
      if (data.counts) setCounts(data.counts);

      setSelectedId((prev) => {
        if (prev && list.some((b) => b._id === prev)) return prev;
        return list[0]?._id ?? null;
      });
    } catch {
      setError("Network error while loading bookings.");
    } finally {
      setLoading(false);
    }
  }, [currentUser?.id, statusFilter, searchQuery]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const selectedBooking =
    bookings.find((item) => item._id === selectedId) ?? bookings[0] ?? null;

  useEffect(() => {
    setNotesDraft(selectedBooking?.notes ?? "");
    setConfirmDeleteId(null);
    setSaveMessage(null);
  }, [selectedBooking?._id, selectedBooking?.notes]);

  const handleStatusChange = async (id: string, nextStatus: BookingStatus) => {
    if (!currentUser?.id) return;
    setSavingId(id);
    setSaveMessage(null);

    try {
      const response = await fetch("/api/bookings", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-studio-user-id": currentUser.id,
        },
        body: JSON.stringify({ id, status: nextStatus }),
      });

      if (response.ok) {
        await fetchBookings();
        setSaveMessage("Status updated");
      }
    } finally {
      setSavingId(null);
    }
  };

  const handleSaveNotes = async () => {
    if (!currentUser?.id || !selectedBooking) return;
    setSavingId(selectedBooking._id);
    setSaveMessage(null);

    try {
      const response = await fetch("/api/bookings", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-studio-user-id": currentUser.id,
        },
        body: JSON.stringify({ id: selectedBooking._id, notes: notesDraft }),
      });

      if (response.ok) {
        await fetchBookings();
        setSaveMessage("Notes saved");
      }
    } finally {
      setSavingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!currentUser?.id) return;
    setSavingId(id);

    try {
      const response = await fetch(
        `/api/bookings?id=${encodeURIComponent(id)}`,
        {
          method: "DELETE",
          headers: {
            "x-studio-user-id": currentUser.id,
          },
        }
      );

      if (response.ok) {
        setConfirmDeleteId(null);
        await fetchBookings();
      }
    } finally {
      setSavingId(null);
    }
  };

  if (!currentUser) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-white p-8 text-sm text-[#5c554e]">
        Sign in to Sanity Studio to access client bookings.
      </div>
    );
  }

  return (
    <div className="min-h-full bg-white text-[#1a1816]">
      <div className="mx-auto max-w-[1360px] px-5 py-8 sm:px-8">
        {/* Top Header */}
        <div className="flex flex-col gap-4 border-b border-[#eae4dc] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.26em] text-[#9a7653] uppercase">
              Durai Brothers · Wedding Films
            </p>
            <h1 className="mt-2 font-serif text-3xl font-normal tracking-tight text-[#1a1816]">
              Client Bookings & Enquiries
            </h1>
          </div>

          <button
            type="button"
            onClick={fetchBookings}
            disabled={loading}
            className="inline-flex w-fit items-center gap-2 border border-[#eae4dc] bg-white px-4 py-2.5 text-[11px] font-medium tracking-[0.18em] text-[#1a1816] uppercase transition-colors hover:border-[#9a7653] hover:text-[#9a7653] disabled:opacity-50"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              strokeWidth={1.5}
            />
            <span>Refresh</span>
          </button>
        </div>

        {/* MongoDB Setup Banner if MONGODB_URI is not yet added */}
        {!configured && !loading && (
          <div className="mt-6 border border-[#9a7653]/40 bg-[#faf8f5] p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#9a7653] text-[#9a7653]">
                <Database className="h-4 w-4" strokeWidth={1.5} />
              </div>
              <div>
                <h2 className="text-sm font-semibold tracking-wide text-[#1a1816]">
                  Booking database not connected yet
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5c554e]">
                  This notice disappears automatically once MongoDB Atlas is
                  connected. Until then, new enquiries submitted on the website
                  run in preview mode.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Summary Stats */}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: "Total Enquiries", value: counts.all, accent: false },
            { label: "New", value: counts.new, accent: true },
            { label: "Contacted", value: counts.contacted, accent: false },
            { label: "Booked", value: counts.booked, accent: false },
          ].map((stat) => (
            <div
              key={stat.label}
              className="border border-[#eae4dc] bg-[#faf8f5] px-5 py-4"
            >
              <p className="text-[10px] font-medium tracking-[0.2em] text-[#8b8279] uppercase">
                {stat.label}
              </p>
              <p
                className={`mt-1.5 font-serif text-3xl font-normal ${
                  stat.accent ? "text-[#9a7653]" : "text-[#1a1816]"
                }`}
              >
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Filters & Search */}
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {(["all", "new", "contacted", "booked", "archived"] as const).map(
              (tab) => {
                const active = statusFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setStatusFilter(tab)}
                    className={`border px-3.5 py-2 text-[11px] font-medium tracking-[0.16em] uppercase transition-colors ${
                      active
                        ? "border-[#9a7653] bg-[#9a7653] text-white"
                        : "border-[#eae4dc] bg-white text-[#5c554e] hover:border-[#9a7653] hover:text-[#1a1816]"
                    }`}
                  >
                    {tab === "all" ? `All (${counts.all})` : STATUS_LABELS[tab]}
                  </button>
                );
              }
            )}
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-[#8b8279]"
              strokeWidth={1.5}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search couple, phone, venue..."
              className="w-full border border-[#eae4dc] bg-white py-2.5 pr-4 pl-9 text-xs text-[#1a1816] placeholder:text-[#8b8279] focus:border-[#9a7653] focus:outline-none"
            />
          </div>
        </div>

        {error && (
          <div className="mt-6 border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
            {error}
          </div>
        )}

        {/* Master-Detail Split */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Bookings List */}
          <div className="space-y-3 lg:col-span-6">
            {loading ? (
              <div className="border border-[#eae4dc] bg-[#faf8f5] p-8 text-center text-xs tracking-widest text-[#8b8279] uppercase">
                Loading enquiries...
              </div>
            ) : bookings.length === 0 ? (
              <div className="border border-[#eae4dc] bg-[#faf8f5] p-10 text-center">
                <p className="font-serif text-xl text-[#1a1816]">
                  No enquiries yet
                </p>
                <p className="mt-1.5 text-xs text-[#8b8279]">
                  Submissions from your /contact form will appear here once
                  MongoDB Atlas is connected.
                </p>
              </div>
            ) : (
              bookings.map((booking) => {
                const isSelected = selectedBooking?._id === booking._id;
                return (
                  <button
                    key={booking._id}
                    type="button"
                    onClick={() => setSelectedId(booking._id)}
                    className={`w-full border p-5 text-left transition-colors ${
                      isSelected
                        ? "border-[#9a7653] bg-[#faf8f5]"
                        : "border-[#eae4dc] bg-white hover:border-[#9a7653]/60"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-serif text-xl font-normal text-[#1a1816]">
                          {booking.coupleName}
                        </h3>
                        <p className="mt-1 text-[11px] tracking-[0.14em] text-[#9a7653] uppercase">
                          {booking.eventType}
                        </p>
                      </div>

                      <span
                        className={`border px-2.5 py-1 text-[10px] font-medium tracking-[0.16em] uppercase ${STATUS_BADGE_CLASSES[booking.status]}`}
                      >
                        {STATUS_LABELS[booking.status]}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-[#5c554e]">
                      {booking.dates && (
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-[#9a7653]" />
                          {booking.dates}
                        </span>
                      )}
                      {booking.venue && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-[#9a7653]" />
                          {booking.venue}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Right: Detail Panel */}
          <div className="lg:col-span-6">
            {selectedBooking ? (
              <div className="border border-[#eae4dc] bg-white p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#eae4dc] pb-5">
                  <div>
                    <p className="text-[10px] font-medium tracking-[0.22em] text-[#9a7653] uppercase">
                      {selectedBooking.eventType}
                    </p>
                    <h2 className="mt-1.5 font-serif text-3xl font-normal text-[#1a1816]">
                      {selectedBooking.coupleName}
                    </h2>
                    <p className="mt-1 text-xs text-[#8b8279]">
                      Received{" "}
                      {new Date(selectedBooking.createdAt).toLocaleString()}
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-status"
                      className="block text-[10px] font-medium tracking-[0.18em] text-[#8b8279] uppercase"
                    >
                      Status
                    </label>
                    <select
                      id="booking-status"
                      value={selectedBooking.status}
                      disabled={savingId === selectedBooking._id}
                      onChange={(e) =>
                        handleStatusChange(
                          selectedBooking._id,
                          e.target.value as BookingStatus
                        )
                      }
                      className="mt-1.5 border border-[#eae4dc] bg-[#faf8f5] px-3 py-2 text-xs font-medium text-[#1a1816] focus:border-[#9a7653] focus:outline-none"
                    >
                      {(
                        ["new", "contacted", "booked", "archived"] as const
                      ).map((st) => (
                        <option key={st} value={st}>
                          {STATUS_LABELS[st]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Contact & Event Details */}
                <dl className="mt-6 grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
                  <div className="border border-[#eae4dc] bg-[#faf8f5] p-3.5">
                    <dt className="text-[10px] tracking-[0.18em] text-[#8b8279] uppercase">
                      Email
                    </dt>
                    <dd className="mt-1.5">
                      <a
                        href={`mailto:${selectedBooking.email}`}
                        className="inline-flex items-center gap-1.5 text-[#1a1816] hover:text-[#9a7653]"
                      >
                        <Mail className="h-3.5 w-3.5 text-[#9a7653]" />
                        {selectedBooking.email}
                      </a>
                    </dd>
                  </div>

                  <div className="border border-[#eae4dc] bg-[#faf8f5] p-3.5">
                    <dt className="text-[10px] tracking-[0.18em] text-[#8b8279] uppercase">
                      Phone
                    </dt>
                    <dd className="mt-1.5">
                      <a
                        href={`tel:${selectedBooking.countryCode}${selectedBooking.phone}`}
                        className="inline-flex items-center gap-1.5 text-[#1a1816] hover:text-[#9a7653]"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#9a7653]" />
                        {selectedBooking.countryCode} {selectedBooking.phone}
                      </a>
                    </dd>
                  </div>

                  <div className="border border-[#eae4dc] bg-[#faf8f5] p-3.5">
                    <dt className="text-[10px] tracking-[0.18em] text-[#8b8279] uppercase">
                      Event Date(s)
                    </dt>
                    <dd className="mt-1.5 text-[#1a1816]">
                      {selectedBooking.dates || "Not specified"}
                    </dd>
                  </div>

                  <div className="border border-[#eae4dc] bg-[#faf8f5] p-3.5">
                    <dt className="text-[10px] tracking-[0.18em] text-[#8b8279] uppercase">
                      Venue & Guests
                    </dt>
                    <dd className="mt-1.5 inline-flex items-center gap-1.5 text-[#1a1816]">
                      <Users className="h-3.5 w-3.5 text-[#9a7653]" />
                      {selectedBooking.venue || "TBD"} ·{" "}
                      {selectedBooking.guestCount}
                    </dd>
                  </div>
                </dl>

                {selectedBooking.message && (
                  <div className="mt-5 border border-[#eae4dc] bg-[#faf8f5] p-4">
                    <p className="text-[10px] font-medium tracking-[0.18em] text-[#8b8279] uppercase">
                      Couple&apos;s Message
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#1a1816]">
                      {selectedBooking.message}
                    </p>
                  </div>
                )}

                {/* Internal Studio Notes */}
                <div className="mt-6">
                  <label
                    htmlFor="studio-notes"
                    className="block text-[10px] font-medium tracking-[0.18em] text-[#8b8279] uppercase"
                  >
                    Internal Studio Notes
                  </label>
                  <textarea
                    id="studio-notes"
                    rows={3}
                    value={notesDraft}
                    onChange={(e) => setNotesDraft(e.target.value)}
                    placeholder="Add call notes, quote sent, or follow-up date..."
                    className="mt-2 w-full border border-[#eae4dc] bg-white p-3 text-xs text-[#1a1816] placeholder:text-[#8b8279] focus:border-[#9a7653] focus:outline-none"
                  />

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={handleSaveNotes}
                        disabled={savingId === selectedBooking._id}
                        className="inline-flex items-center gap-2 border border-[#1a1816] bg-[#1a1816] px-4 py-2 text-[10px] font-medium tracking-[0.2em] text-white uppercase transition-colors hover:border-[#9a7653] hover:bg-[#9a7653] disabled:opacity-50"
                      >
                        <Check className="h-3 w-3" />
                        <span>Save Notes</span>
                      </button>

                      {saveMessage && (
                        <span className="text-xs text-[#9a7653]">
                          {saveMessage}
                        </span>
                      )}
                    </div>

                    {confirmDeleteId === selectedBooking._id ? (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleDelete(selectedBooking._id)}
                          className="border border-red-600 bg-red-600 px-3 py-1.5 text-[10px] font-medium tracking-[0.16em] text-white uppercase"
                        >
                          Confirm Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="border border-[#eae4dc] px-3 py-1.5 text-[10px] tracking-[0.16em] text-[#5c554e] uppercase"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(selectedBooking._id)}
                        className="inline-flex items-center gap-1.5 text-[11px] text-[#8b8279] transition-colors hover:text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex h-full min-h-[260px] items-center justify-center border border-[#eae4dc] bg-[#faf8f5] p-8 text-xs tracking-wider text-[#8b8279] uppercase">
                Select an enquiry to view details
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
