"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CalendarCheck2,
  CheckCircle2,
  Clock,
  FileCheck2,
  Loader2,
  MessageCircle,
  Phone,
  Sparkles,
  X,
} from "lucide-react";
import { VENUE_CONTACT_INFO } from "@/data/mockVenueData";
import {
  calculateQuoteEstimate,
  checkDateAvailability,
  formatNaira,
  submitBookingInquiry,
} from "@/services/venueService";
import type {
  AvailabilityCheckResult,
  BookingAddOns,
  BookingInquiry,
  BookingQuoteResponse,
  EventTypeOption,
  Hall,
} from "@/types/venue";

interface BookingQuoteSectionProps {
  halls: Hall[];
  selectedHallId: string;
  onChangeSelectedHallId: (hallId: string) => void;
  selectedEventType: EventTypeOption;
  onChangeEventType: (eventType: EventTypeOption) => void;
  numberOfDays: number;
  onChangeNumberOfDays: (days: number) => void;
  addOns: BookingAddOns;
  onChangeAddOns: (addOns: BookingAddOns) => void;
}

const EVENT_TYPES: EventTypeOption[] = [
  "Wedding",
  "Conference",
  "Gala",
  "Concert",
  "Seminar",
  "Other",
];

function getDefaultFutureDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 30);
  return date.toISOString().split("T")[0];
}

export function BookingQuoteSection({
  halls,
  selectedHallId,
  onChangeSelectedHallId,
  selectedEventType,
  onChangeEventType,
  numberOfDays,
  onChangeNumberOfDays,
  addOns,
  onChangeAddOns,
}: BookingQuoteSectionProps) {
  const [fullName, setFullName] = useState("");
  const [organization, setOrganization] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [guestCount, setGuestCount] = useState<number>(300);
  const [eventDate, setEventDate] = useState<string>("");
  const [notes, setNotes] = useState("");

  const [availabilityState, setAvailabilityState] = useState<{
    key: string;
    result: AvailabilityCheckResult | null;
  }>({ key: "", result: null });

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [quoteModal, setQuoteModal] = useState<BookingQuoteResponse | null>(
    null
  );

  const currentInquiry: BookingInquiry = useMemo(
    () => ({
      fullName: fullName.trim() || "Prospective Client",
      organization: organization.trim() || undefined,
      phone: phone.trim(),
      email: email.trim(),
      eventType: selectedEventType,
      preferredHallId: selectedHallId || "recommend",
      guestCount: Number(guestCount) || 100,
      eventDate,
      numberOfDays: Math.max(1, Number(numberOfDays) || 1),
      addOns,
      notes: notes.trim() || undefined,
    }),
    [
      fullName,
      organization,
      phone,
      email,
      selectedEventType,
      selectedHallId,
      guestCount,
      eventDate,
      numberOfDays,
      addOns,
      notes,
    ]
  );

  const liveEstimate = useMemo(
    () => calculateQuoteEstimate(currentInquiry),
    [currentInquiry]
  );

  const targetHallForCheck =
    selectedHallId === "recommend" ? liveEstimate.hallId : selectedHallId;
  const activeCheckKey = eventDate ? `${eventDate}:${targetHallForCheck}` : "";
  const checkingDate =
    Boolean(activeCheckKey) && availabilityState.key !== activeCheckKey;
  const availability =
    availabilityState.key === activeCheckKey ? availabilityState.result : null;

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setEventDate((prev) => prev || getDefaultFutureDate());
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!eventDate) return;
    let cancelled = false;
    const key = `${eventDate}:${targetHallForCheck}`;

    checkDateAvailability(eventDate, targetHallForCheck)
      .then((response) => {
        if (!cancelled) {
          setAvailabilityState({ key, result: response.data });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setAvailabilityState({ key, result: null });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [eventDate, targetHallForCheck]);

  const toggleAddOn = (key: keyof BookingAddOns) => {
    onChangeAddOns({ ...addOns, [key]: !addOns[key] });
  };

  const validateRequiredFields = (): boolean => {
    if (!fullName.trim()) {
      setFormError("Please enter your full name.");
      return false;
    }
    if (!phone.trim()) {
      setFormError("Please enter a phone number.");
      return false;
    }
    if (!email.trim() || !email.includes("@")) {
      setFormError("Please enter a valid email address.");
      return false;
    }
    if (!eventDate) {
      setFormError("Please select your preferred event date.");
      return false;
    }
    setFormError(null);
    return true;
  };

  const handleSubmitQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateRequiredFields()) return;

    setSubmitting(true);
    try {
      const response = await submitBookingInquiry(currentInquiry);
      if (response.success) {
        setQuoteModal(response.data);
      } else {
        setFormError(response.message ?? "Unable to process quote request.");
      }
    } catch {
      setFormError(
        "Unable to submit online. Please use WhatsApp or call +234 810 071 8883."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleSendWhatsApp = () => {
    const selectedAddOnsList: string[] = [];
    if (addOns.hotelRoomBlock)
      selectedAddOnsList.push("Chida Hotel Room Block");
    if (addOns.inHouseCatering) selectedAddOnsList.push("In-House Catering");
    if (addOns.avStagePackage)
      selectedAddOnsList.push("AV / Stage Lighting Package");

    const hallDisplay =
      selectedHallId === "recommend"
        ? `Recommended: ${liveEstimate.hallName} (${guestCount} guests)`
        : liveEstimate.hallName;

    const lines = [
      `Hello Chida Event Centre Desk,`,
      `I would like an official quote & availability check:`,
      `• *Name:* ${fullName.trim() || "Event Planner"}`,
      organization.trim() ? `• *Organization:* ${organization.trim()}` : null,
      phone.trim() ? `• *Phone:* ${phone.trim()}` : null,
      email.trim() ? `• *Email:* ${email.trim()}` : null,
      `• *Event:* ${selectedEventType}`,
      `• *Hall:* ${hallDisplay}`,
      `• *Guests:* ${guestCount.toLocaleString()}`,
      `• *Date:* ${eventDate || "Flexible"} (${numberOfDays} ${
        numberOfDays === 1 ? "day" : "days"
      })`,
      `• *Add-ons:* ${
        selectedAddOnsList.length > 0
          ? selectedAddOnsList.join(", ")
          : "Hall Only"
      }`,
      `• *Estimate:* ${formatNaira(liveEstimate.estimatedTotalNgn)}`,
      notes.trim() ? `• *Notes:* ${notes.trim()}` : null,
    ].filter(Boolean);

    const url = `https://wa.me/${
      VENUE_CONTACT_INFO.whatsappNumber
    }?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="booking" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A7414]">
            Direct Booking Desk
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0F172A]">
            Check Availability &amp; Instant Quote
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form */}
          <form
            onSubmit={handleSubmitQuote}
            className="lg:col-span-7 rounded-3xl border border-[#E6E1D6] bg-[#F8F7F4] p-6 sm:p-8 space-y-4"
          >
            {formError && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
              >
                {formError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-fullname"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Full Name *
                </label>
                <input
                  id="booking-fullname"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-[#D9D2C5] bg-white px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="booking-organization"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Organization / Family
                </label>
                <input
                  id="booking-organization"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Optional"
                  className="w-full rounded-xl border border-[#D9D2C5] bg-white px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-phone"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Phone (WhatsApp) *
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+234 803 000 0000"
                  className="w-full rounded-xl border border-[#D9D2C5] bg-white px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="booking-email"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Email *
                </label>
                <input
                  id="booking-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full rounded-xl border border-[#D9D2C5] bg-white px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-event-type"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Event Type
                </label>
                <select
                  id="booking-event-type"
                  value={selectedEventType}
                  onChange={(e) =>
                    onChangeEventType(e.target.value as EventTypeOption)
                  }
                  className="w-full rounded-xl border border-[#D9D2C5] bg-white px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#D4AF37] focus:outline-none"
                >
                  {EVENT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="booking-hall"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Preferred Hall
                </label>
                <select
                  id="booking-hall"
                  value={selectedHallId}
                  onChange={(e) => onChangeSelectedHallId(e.target.value)}
                  className="w-full rounded-xl border border-[#D9D2C5] bg-white px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#D4AF37] focus:outline-none"
                >
                  <option value="recommend">
                    Recommend Based on Guest Count
                  </option>
                  {halls.map((hall) => (
                    <option key={hall.id} value={hall.id}>
                      {hall.name} ({formatNaira(hall.dailyRateNgn)}/day)
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="booking-guests"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Guests
                </label>
                <input
                  id="booking-guests"
                  type="number"
                  min={10}
                  max={8000}
                  value={guestCount}
                  onChange={(e) =>
                    setGuestCount(Math.max(10, Number(e.target.value) || 10))
                  }
                  className="w-full rounded-xl border border-[#D9D2C5] bg-white px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-date"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Event Date *
                </label>
                <input
                  id="booking-date"
                  type="date"
                  required
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full rounded-xl border border-[#D9D2C5] bg-white px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-days"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Days
                </label>
                <input
                  id="booking-days"
                  type="number"
                  min={1}
                  max={14}
                  value={numberOfDays}
                  onChange={(e) =>
                    onChangeNumberOfDays(
                      Math.max(1, Number(e.target.value) || 1)
                    )
                  }
                  className="w-full rounded-xl border border-[#D9D2C5] bg-white px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
            </div>

            {/* Availability Status */}
            <div className="rounded-xl border border-[#E6E1D6] bg-white px-4 py-2.5 flex items-center gap-2.5 text-xs">
              {checkingDate ? (
                <>
                  <Loader2 className="h-4 w-4 text-[#9A7414] animate-spin shrink-0" />
                  <span className="text-slate-600">
                    Checking availability for {liveEstimate.hallName}...
                  </span>
                </>
              ) : availability ? (
                <>
                  <CalendarCheck2
                    className={`h-4 w-4 shrink-0 ${
                      availability.available
                        ? "text-emerald-600"
                        : "text-amber-600"
                    }`}
                  />
                  <span
                    className={`font-medium ${
                      availability.available
                        ? "text-emerald-800"
                        : "text-amber-800"
                    }`}
                  >
                    {availability.statusMessage}
                  </span>
                </>
              ) : null}
            </div>

            {/* Add-ons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
              {[
                { key: "hotelRoomBlock" as const, label: "Hotel Room Block" },
                { key: "inHouseCatering" as const, label: "In-House Catering" },
                { key: "avStagePackage" as const, label: "AV / Stage Package" },
              ].map((item) => {
                const checked = addOns[item.key];
                return (
                  <label
                    key={item.key}
                    className={`cursor-pointer rounded-xl border px-3.5 py-2.5 transition-colors flex items-center gap-2.5 text-xs font-semibold ${
                      checked
                        ? "border-[#D4AF37] bg-[#D4AF37]/10 text-[#0F172A]"
                        : "border-[#D9D2C5] bg-white text-slate-700"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleAddOn(item.key)}
                      className="h-4 w-4 rounded accent-[#0F172A]"
                    />
                    <span>{item.label}</span>
                  </label>
                );
              })}
            </div>

            <div>
              <label
                htmlFor="booking-notes"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Notes
              </label>
              <textarea
                id="booking-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Optional setup details or inspection request..."
                className="w-full rounded-xl border border-[#D9D2C5] bg-white px-4 py-2 text-sm text-[#0F172A] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#0F172A] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#1E293B] disabled:opacity-60 transition-colors"
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <FileCheck2 className="h-4 w-4 text-[#D4AF37]" />
                )}
                <span>
                  {submitting ? "Generating Quote..." : "Request Official Quote"}
                </span>
              </button>

              <button
                type="button"
                onClick={handleSendWhatsApp}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-6 py-3.5 text-sm font-semibold text-[#0F172A] hover:bg-[#C59B27] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send via WhatsApp</span>
              </button>
            </div>
          </form>

          {/* Estimate Card */}
          <aside className="lg:col-span-5 rounded-3xl bg-[#0F172A] text-white p-6 sm:p-8 border border-[#D4AF37]/40 lg:sticky lg:top-24">
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                  Instant Estimate
                </div>
                <h3 className="font-display text-2xl font-bold mt-1">
                  {liveEstimate.hallName}
                </h3>
              </div>
              {liveEstimate.multiDayDiscountApplied && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#D4AF37] px-3 py-1 text-[11px] font-bold text-[#0F172A]">
                  <Sparkles className="h-3 w-3" />
                  -10%
                </span>
              )}
            </div>

            <div className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between text-slate-300">
                <span>
                  Hall ({liveEstimate.numberOfDays}{" "}
                  {liveEstimate.numberOfDays === 1 ? "day" : "days"})
                </span>
                <span className="font-semibold text-white">
                  {formatNaira(
                    liveEstimate.baseHallRateNgn * liveEstimate.numberOfDays
                  )}
                </span>
              </div>

              {liveEstimate.multiDayDiscountApplied && (
                <div className="flex justify-between text-emerald-300">
                  <span>Multi-Day Discount</span>
                  <span className="font-semibold">
                    -{formatNaira(liveEstimate.discountAmountNgn)}
                  </span>
                </div>
              )}

              <div className="flex justify-between text-slate-300">
                <span>Add-ons</span>
                <span className="font-semibold text-white">
                  {liveEstimate.addOnsEstimateNgn > 0
                    ? formatNaira(liveEstimate.addOnsEstimateNgn)
                    : "₦0"}
                </span>
              </div>

              <div className="pt-4 border-t border-white/15 flex items-baseline justify-between">
                <span className="text-sm text-slate-200">Estimated Total</span>
                <span className="font-display text-3xl font-bold text-[#D4AF37]">
                  {formatNaira(liveEstimate.estimatedTotalNgn)}
                </span>
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-white/[0.06] border border-white/10 p-4 space-y-2 text-xs text-slate-200">
              <div className="flex items-center gap-2 font-semibold text-[#F3DC8C]">
                <Clock className="h-3.5 w-3.5" />
                <span>24/7 Utako Events Desk</span>
              </div>
              <div className="flex flex-col gap-1">
                <a
                  href={`tel:${VENUE_CONTACT_INFO.primaryPhoneE164}`}
                  className="inline-flex items-center gap-2 hover:text-[#D4AF37]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>{VENUE_CONTACT_INFO.primaryPhoneDisplay}</span>
                </a>
                <a
                  href={`tel:${VENUE_CONTACT_INFO.secondaryPhoneE164}`}
                  className="inline-flex items-center gap-2 hover:text-[#D4AF37]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>{VENUE_CONTACT_INFO.secondaryPhoneDisplay}</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Quote Confirmation Modal */}
      {quoteModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/75 backdrop-blur-xs p-4"
        >
          <div className="relative w-full max-w-md rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#E6E1D6]">
            <button
              type="button"
              onClick={() => setQuoteModal(null)}
              aria-label="Close quote confirmation"
              className="absolute top-4 right-4 rounded-full p-2 text-slate-400 hover:bg-slate-100"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 border border-emerald-200 mb-4">
              <CheckCircle2 className="h-6 w-6" />
            </div>

            <h3
              id="quote-modal-title"
              className="font-display text-2xl font-bold text-[#0F172A]"
            >
              Quote Summary Ready
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Ref:{" "}
              <span className="font-mono font-bold text-[#0F172A]">
                {quoteModal.referenceId}
              </span>
            </p>

            <div className="mt-5 rounded-2xl border border-[#E6E1D6] bg-[#F8F7F4] p-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Hall</span>
                <span className="font-semibold text-[#0F172A]">
                  {quoteModal.hallName}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Date</span>
                <span className="font-semibold text-[#0F172A]">
                  {eventDate} ({quoteModal.numberOfDays}d)
                </span>
              </div>
              <div className="pt-2 border-t border-[#E6E1D6] flex justify-between items-baseline">
                <span className="font-semibold text-[#0F172A]">Estimate</span>
                <span className="font-display text-2xl font-bold text-[#9A7414]">
                  {formatNaira(quoteModal.estimatedTotalNgn)}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleSendWhatsApp}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-[#C59B27]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send on WhatsApp</span>
              </button>
              <button
                type="button"
                onClick={() => setQuoteModal(null)}
                className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
