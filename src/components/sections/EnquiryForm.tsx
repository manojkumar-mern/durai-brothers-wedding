"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

const EVENT_OPTIONS = [
  "Engagement",
  "Reception",
  "Wedding",
  "Haldi & Sangeet",
  "Wedding Announcement",
  "Pre Wedding Events",
  "Couple Portrait Session",
  "Baby Shower",
  "Maternity/Family",
  "Other",
] as const;

const GUEST_COUNT_OPTIONS = [
  "Below 100",
  "100 – 250",
  "250 – 500",
  "500+",
  "Intimate / Private",
] as const;

const REFERRAL_OPTIONS = [
  "Website",
  "Instagram",
  "Friends & Family",
  "Wedding Planner",
  "Google Search",
  "Other",
] as const;

const COUNTRY_CODES = [
  { code: "+91", label: "IN +91" },
  { code: "+1", label: "US +1" },
  { code: "+44", label: "UK +44" },
  { code: "+971", label: "AE +971" },
  { code: "+65", label: "SG +65" },
  { code: "+61", label: "AU +61" },
] as const;

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"] as const;

const MONTHS_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

const MONTHS_FULL = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

interface EnquiryFormState {
  coupleName: string;
  email: string;
  countryCode: string;
  phone: string;
  eventType: string;
  customEventType: string;
  venue: string;
  dates: string;
  guestCount: string;
  referralSource: string;
  message: string;
}

const INITIAL_FORM_STATE: EnquiryFormState = {
  coupleName: "",
  email: "",
  countryCode: "+91",
  phone: "",
  eventType: "Wedding",
  customEventType: "",
  venue: "",
  dates: "",
  guestCount: "100 – 250",
  referralSource: "Website",
  message: "",
};

function formatDateToken(year: number, month: number, day: number): string {
  const paddedDay = String(day).padStart(2, "0");
  return `${paddedDay} ${MONTHS_SHORT[month]} ${year}`;
}

function parseDateTokens(value: string): string[] {
  return value
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
}

export function EnquiryForm() {
  const [form, setForm] = useState<EnquiryFormState>(INITIAL_FORM_STATE);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryFormState, string>>>({});

  // Calendar popover state (optional multi-date helper alongside manual typing)
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [viewDate, setViewDate] = useState(() => {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  });

  const dateWrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!calendarOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dateWrapperRef.current &&
        !dateWrapperRef.current.contains(event.target as Node)
      ) {
        setCalendarOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCalendarOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [calendarOpen]);

  const updateField = <K extends keyof EnquiryFormState>(
    field: K,
    value: EnquiryFormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const selectedDateTokens = parseDateTokens(form.dates);

  const toggleCalendarDate = (day: number) => {
    const token = formatDateToken(viewDate.year, viewDate.month, day);
    const existing = parseDateTokens(form.dates);
    const alreadySelected = existing.some(
      (item) => item.toLowerCase() === token.toLowerCase()
    );

    const nextTokens = alreadySelected
      ? existing.filter((item) => item.toLowerCase() !== token.toLowerCase())
      : [...existing, token];

    updateField("dates", nextTokens.join(", "));
  };

  const handlePrevMonth = () => {
    setViewDate((prev) => {
      if (prev.month === 0) {
        return { year: prev.year - 1, month: 11 };
      }
      return { year: prev.year, month: prev.month - 1 };
    });
  };

  const handleNextMonth = () => {
    setViewDate((prev) => {
      if (prev.month === 11) {
        return { year: prev.year + 1, month: 0 };
      }
      return { year: prev.year, month: prev.month + 1 };
    });
  };

  const daysInMonth = new Date(viewDate.year, viewDate.month + 1, 0).getDate();
  // Convert JS Sunday=0..Saturday=6 into Monday=0..Sunday=6
  const firstWeekdayIndex =
    (new Date(viewDate.year, viewDate.month, 1).getDay() + 6) % 7;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: Partial<Record<keyof EnquiryFormState, string>> = {};
    if (!form.coupleName.trim()) {
      nextErrors.coupleName = "Please enter your names.";
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, "").length < 7) {
      nextErrors.phone = "Please enter a valid phone number.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstInvalidId = nextErrors.coupleName
        ? "couple-name"
        : nextErrors.email
          ? "email-address"
          : "phone-number";
      document.getElementById(firstInvalidId)?.focus();
      return;
    }

    setErrors({});
    setSubmitError(null);
    setCalendarOpen(false);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/enquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setSubmitError(
          data.error || "Unable to send your enquiry. Please try again."
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setSubmitError("Network error while submitting. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM_STATE);
    setErrors({});
    setSubmitError(null);
    setSubmitted(false);
  };

  const inputBaseClass =
    "w-full border border-hairline bg-canvas px-4 py-3.5 text-sm font-light text-ink placeholder:text-ink-muted/70 transition-colors duration-200 hover:border-ink-muted/60 focus:border-accent focus:outline-none";

  const selectBaseClass =
    "w-full appearance-none border border-hairline bg-canvas py-3.5 pr-10 pl-4 text-sm font-light text-ink transition-colors duration-200 hover:border-ink-muted/60 focus:border-accent focus:outline-none cursor-pointer";

  if (submitted) {
    return (
      <div className="border border-hairline bg-canvas p-8 sm:p-12 lg:p-14">
        <div className="flex items-center gap-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-accent text-accent">
            <Check className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <p className="text-[11px] font-medium tracking-[0.26em] text-accent uppercase">
            Enquiry Preview Recorded
          </p>
        </div>

        <h2 className="mt-5 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl">
          Thank you, {form.coupleName}.
        </h2>

        <p className="mt-3 max-w-xl text-sm leading-[1.8] font-light text-ink-secondary sm:text-[15px]">
          This is a design prototype preview—no data has been sent to a backend.
          In production, our studio team would receive your celebration details
          and follow up within 24 hours.
        </p>

        <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-hairline pt-6 text-sm sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <dt className="text-[10px] font-medium tracking-[0.22em] text-ink-muted uppercase">
              Event
            </dt>
            <dd className="mt-1 text-ink">
              {form.eventType === "Other"
                ? form.customEventType.trim() || "Other"
                : form.eventType}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-medium tracking-[0.22em] text-ink-muted uppercase">
              Date(s)
            </dt>
            <dd className="mt-1 text-ink">
              {form.dates.trim() || "To be confirmed"}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-medium tracking-[0.22em] text-ink-muted uppercase">
              Venue
            </dt>
            <dd className="mt-1 text-ink">
              {form.venue.trim() || "To be confirmed"}
            </dd>
          </div>
        </dl>

        <div className="mt-8">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 border border-hairline px-6 py-3 text-[11px] font-medium tracking-[0.22em] text-ink uppercase transition-colors duration-300 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-hairline bg-canvas p-6 sm:p-10 lg:p-14">
      {/* Header */}
      <div className="border-b border-hairline pb-8">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
          <p className="text-[11px] font-medium tracking-[0.26em] text-accent uppercase">
            Invite Us
          </p>
        </div>

        <h2 className="mt-4 font-serif text-3xl leading-[1.12] font-normal tracking-[-0.015em] text-ink sm:text-4xl lg:text-[2.65rem]">
          Request your tailored quotation
        </h2>

        <p className="mt-3 max-w-xl text-sm leading-[1.75] font-light text-ink-secondary sm:text-[15px]">
          Give us a few details about your celebration and our studio team will
          reach out promptly with availability and coverage options.
        </p>
      </div>

      {/* Form Fields */}
      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-7">
        {/* Row 1: Couple Name & Email */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="group">
            <label
              htmlFor="couple-name"
              className="block text-[11px] font-medium tracking-[0.2em] text-ink-secondary uppercase transition-colors duration-200 group-focus-within:text-accent"
            >
              Couple Name <span className="text-accent">*</span>
            </label>
            <input
              id="couple-name"
              name="coupleName"
              type="text"
              required
              value={form.coupleName}
              onChange={(e) => updateField("coupleName", e.target.value)}
              placeholder="E.g. Suriya & Jyothika"
              aria-invalid={Boolean(errors.coupleName)}
              className={`${inputBaseClass} mt-2.5 ${
                errors.coupleName ? "border-red-500 focus:border-red-500" : ""
              }`}
            />
            {errors.coupleName && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.coupleName}
              </p>
            )}
          </div>

          <div className="group">
            <label
              htmlFor="email-address"
              className="block text-[11px] font-medium tracking-[0.2em] text-ink-secondary uppercase transition-colors duration-200 group-focus-within:text-accent"
            >
              Email Address <span className="text-accent">*</span>
            </label>
            <input
              id="email-address"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="E.g. suriyajyothika@gmail.com"
              aria-invalid={Boolean(errors.email)}
              className={`${inputBaseClass} mt-2.5 ${
                errors.email ? "border-red-500 focus:border-red-500" : ""
              }`}
            />
            {errors.email && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        {/* Row 2: Phone Number & Choose Event */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="group">
            <label
              htmlFor="phone-number"
              className="block text-[11px] font-medium tracking-[0.2em] text-ink-secondary uppercase transition-colors duration-200 group-focus-within:text-accent"
            >
              Phone Number <span className="text-accent">*</span>
            </label>
            <div className="mt-2.5 flex">
              <div className="relative shrink-0">
                <select
                  aria-label="Country dial code"
                  value={form.countryCode}
                  onChange={(e) => updateField("countryCode", e.target.value)}
                  className="h-full cursor-pointer appearance-none border border-r-0 border-hairline bg-surface py-3.5 pr-7 pl-3.5 text-xs font-medium tracking-[0.08em] text-ink transition-colors duration-200 hover:border-ink-muted/60 focus:border-accent focus:outline-none"
                >
                  {COUNTRY_CODES.map((country) => (
                    <option key={country.code} value={country.code}>
                      {country.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute top-1/2 right-2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>

              <input
                id="phone-number"
                name="phone"
                type="tel"
                required
                value={form.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                placeholder="98765 43210"
                aria-invalid={Boolean(errors.phone)}
                className={`${inputBaseClass} ${
                  errors.phone ? "border-red-500 focus:border-red-500" : ""
                }`}
              />
            </div>
            {errors.phone && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.phone}
              </p>
            )}
          </div>

          <div className="group">
            <label
              htmlFor="choose-event"
              className="block text-[11px] font-medium tracking-[0.2em] text-ink-secondary uppercase transition-colors duration-200 group-focus-within:text-accent"
            >
              Choose Event
            </label>
            <div className="relative mt-2.5">
              <select
                id="choose-event"
                name="eventType"
                value={form.eventType}
                onChange={(e) => updateField("eventType", e.target.value)}
                className={selectBaseClass}
              >
                {EVENT_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted transition-colors duration-200 group-focus-within:text-accent"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>

            {form.eventType === "Other" && (
              <div className="mt-3">
                <input
                  id="custom-event"
                  name="customEventType"
                  type="text"
                  aria-label="Specify your event"
                  value={form.customEventType}
                  onChange={(e) =>
                    updateField("customEventType", e.target.value)
                  }
                  placeholder="Write your event manually"
                  className={inputBaseClass}
                />
              </div>
            )}
          </div>
        </div>

        {/* Row 3: Venue & Hybrid Manual/Calendar Multi-Date Input */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="group">
            <label
              htmlFor="venue"
              className="block text-[11px] font-medium tracking-[0.2em] text-ink-secondary uppercase transition-colors duration-200 group-focus-within:text-accent"
            >
              Venue
            </label>
            <input
              id="venue"
              name="venue"
              type="text"
              value={form.venue}
              onChange={(e) => updateField("venue", e.target.value)}
              placeholder="E.g. Hotel, Courtyard, or City"
              className={`${inputBaseClass} mt-2.5`}
            />
          </div>

          <div ref={dateWrapperRef} className="group relative">
            <label
              htmlFor="event-dates"
              className="block text-[11px] font-medium tracking-[0.2em] text-ink-secondary uppercase transition-colors duration-200 group-focus-within:text-accent"
            >
              Event Date(s)
            </label>

            <div className="relative mt-2.5">
              <input
                id="event-dates"
                name="dates"
                type="text"
                value={form.dates}
                onChange={(e) => updateField("dates", e.target.value)}
                placeholder="E.g. 14 Dec 2026, 15 Dec 2026"
                className={`${inputBaseClass} pr-12`}
              />

              <button
                type="button"
                onClick={() => setCalendarOpen((prev) => !prev)}
                aria-expanded={calendarOpen}
                aria-label="Toggle multi-date calendar picker"
                className={`absolute top-1/2 right-2 flex h-9 w-9 -translate-y-1/2 items-center justify-center transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-accent ${
                  calendarOpen
                    ? "text-accent"
                    : "text-ink-muted hover:text-accent"
                }`}
              >
                <Calendar className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <p className="mt-1.5 text-[11px] font-light text-ink-muted">
              Type single or multiple dates manually, or pick multiple dates with
              the calendar icon.
            </p>

            {/* Minimal Multi-Date Calendar Popover */}
            {calendarOpen && (
              <div
                role="dialog"
                aria-label="Choose event dates"
                className="absolute right-0 left-0 z-30 mt-2 border border-hairline bg-canvas p-5 shadow-[0_14px_34px_rgba(26,24,22,0.08)] sm:left-auto sm:w-[320px]"
              >
                <div className="flex items-center justify-between border-b border-hairline pb-3">
                  <button
                    type="button"
                    onClick={handlePrevMonth}
                    aria-label="Previous month"
                    className="flex h-8 w-8 items-center justify-center text-ink-muted transition-colors hover:text-accent"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                  </button>

                  <span className="font-serif text-lg font-normal text-ink">
                    {MONTHS_FULL[viewDate.month]} {viewDate.year}
                  </span>

                  <button
                    type="button"
                    onClick={handleNextMonth}
                    aria-label="Next month"
                    className="flex h-8 w-8 items-center justify-center text-ink-muted transition-colors hover:text-accent"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>

                {/* Weekday Headers */}
                <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[10px] font-medium tracking-[0.16em] text-ink-muted uppercase">
                  {WEEKDAYS.map((day) => (
                    <span key={day} className="py-1">
                      {day}
                    </span>
                  ))}
                </div>

                {/* Calendar Days */}
                <div className="mt-1 grid grid-cols-7 gap-1 text-center">
                  {Array.from({ length: firstWeekdayIndex }).map((_, idx) => (
                    <span key={`empty-${idx}`} aria-hidden="true" />
                  ))}

                  {Array.from({ length: daysInMonth }).map((_, idx) => {
                    const day = idx + 1;
                    const token = formatDateToken(
                      viewDate.year,
                      viewDate.month,
                      day
                    );
                    const isSelected = selectedDateTokens.some(
                      (item) => item.toLowerCase() === token.toLowerCase()
                    );

                    return (
                      <button
                        key={token}
                        type="button"
                        onClick={() => toggleCalendarDate(day)}
                        aria-pressed={isSelected}
                        aria-label={token}
                        className={`flex h-9 w-full items-center justify-center text-xs transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-accent ${
                          isSelected
                            ? "bg-accent font-medium text-canvas"
                            : "text-ink-secondary hover:bg-surface hover:text-ink"
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>

                {/* Footer Controls */}
                <div className="mt-4 flex items-center justify-between border-t border-hairline pt-3">
                  <button
                    type="button"
                    onClick={() => updateField("dates", "")}
                    className="inline-flex items-center gap-1.5 text-[10px] font-medium tracking-[0.2em] text-ink-muted uppercase transition-colors hover:text-ink"
                  >
                    <X className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
                    <span>Clear</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCalendarOpen(false)}
                    className="inline-flex items-center gap-1.5 text-[10px] font-medium tracking-[0.2em] text-accent uppercase transition-colors hover:text-ink"
                  >
                    <Check className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                    <span>Done</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Row 4: No. of Guests & How Did You Hear About Us */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="group">
            <label
              htmlFor="guest-count"
              className="block text-[11px] font-medium tracking-[0.2em] text-ink-secondary uppercase transition-colors duration-200 group-focus-within:text-accent"
            >
              No. Of Guests
            </label>
            <div className="relative mt-2.5">
              <select
                id="guest-count"
                name="guestCount"
                value={form.guestCount}
                onChange={(e) => updateField("guestCount", e.target.value)}
                className={selectBaseClass}
              >
                {GUEST_COUNT_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted transition-colors duration-200 group-focus-within:text-accent"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="group">
            <label
              htmlFor="referral-source"
              className="block text-[11px] font-medium tracking-[0.2em] text-ink-secondary uppercase transition-colors duration-200 group-focus-within:text-accent"
            >
              How Do You Know?
            </label>
            <div className="relative mt-2.5">
              <select
                id="referral-source"
                name="referralSource"
                value={form.referralSource}
                onChange={(e) => updateField("referralSource", e.target.value)}
                className={selectBaseClass}
              >
                {REFERRAL_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted transition-colors duration-200 group-focus-within:text-accent"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* Row 5: Message */}
        <div className="group">
          <label
            htmlFor="enquiry-message"
            className="block text-[11px] font-medium tracking-[0.2em] text-ink-secondary uppercase transition-colors duration-200 group-focus-within:text-accent"
          >
            Write Your Message Below
          </label>
          <textarea
            id="enquiry-message"
            name="message"
            rows={4}
            value={form.message}
            onChange={(e) => updateField("message", e.target.value)}
            placeholder="Tell us about your ceremony, events, or photography & film preferences..."
            className={`${inputBaseClass} mt-2.5 resize-y`}
          />
        </div>

        {/* Submit Action */}
        <div className="flex flex-col gap-4 border-t border-hairline pt-7 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[11px] tracking-[0.18em] text-ink-muted uppercase">
              Required fields marked with <span className="text-accent">*</span>
            </p>
            {Object.values(errors).some(Boolean) && (
              <p
                role="alert"
                className="mt-1.5 text-xs font-medium text-red-600"
              >
                Please fill in the required * fields above and submit.
              </p>
            )}
            {submitError && (
              <p
                role="alert"
                className="mt-1.5 text-xs font-medium text-red-600"
              >
                {submitError}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="group inline-flex items-center justify-center gap-3 border border-ink bg-ink px-9 py-4 text-[11px] font-medium tracking-[0.24em] text-canvas uppercase transition-colors duration-300 hover:border-accent hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            <span>{isSubmitting ? "Submitting..." : "Submit Enquiry"}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </button>
        </div>
      </form>
    </div>
  );
}
