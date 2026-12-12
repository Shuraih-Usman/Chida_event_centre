"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { VENUE_CONTACT_INFO } from "@/data/mockVenueData";

interface LocationFooterProps {
  showMapSection?: boolean;
}

export function LocationFooter({ showMapSection = true }: LocationFooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes("@")) return;
    setSubscribed(true);
    setNewsletterEmail("");
  };

  return (
    <div id="location">
      {showMapSection && (
        <section className="bg-[#F8F7F4] py-16 sm:py-20 border-t border-[#E6E1D6]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A7414]">
                  Location &amp; Dual Access
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0F172A]">
                  Visit Us in Utako, Abuja
                </h2>
              </div>
              <a
                href={VENUE_CONTACT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 self-start rounded-full bg-[#0F172A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#D4AF37] hover:text-[#0F172A] transition-colors"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-7 overflow-hidden rounded-3xl border border-[#E6E1D6] bg-white min-h-[300px] sm:min-h-[340px] relative">
                <iframe
                  title="Chida Event Centre Utako Abuja Map"
                  src="https://www.google.com/maps?q=Chida+Event+Centre+Utako+Abuja&output=embed"
                  className="absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="lg:col-span-5 rounded-3xl border border-[#E6E1D6] bg-white p-6 sm:p-7 flex flex-col justify-between space-y-5">
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="h-4 w-4 text-[#9A7414] mt-1 shrink-0" />
                    <div>
                      <div className="font-semibold text-[#0F172A]">
                        {VENUE_CONTACT_INFO.primaryAddress}
                      </div>
                      <div className="text-xs text-slate-500 mt-1">
                        Rear access: Solomon Lar Way / Ahmadu Bello Way axis
                      </div>
                    </div>
                  </div>
                </div>

                <ul className="divide-y divide-slate-100 text-xs sm:text-sm">
                  {VENUE_CONTACT_INFO.landmarks.map((landmark) => (
                    <li
                      key={landmark.name}
                      className="py-2 flex items-center justify-between gap-2"
                    >
                      <span className="text-slate-700">{landmark.name}</span>
                      <span className="font-semibold text-[#9A7414]">
                        {landmark.distance}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Clean 4-Column Footer */}
      <footer className="bg-[#0F172A] text-slate-300 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 space-y-3">
              <div className="font-display text-xl font-bold text-white">
                Chida Event Centre
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Extension of {VENUE_CONTACT_INFO.parentBrand} (Est. 2003) •
                Utako District, Abuja.
              </p>
              <div className="inline-flex items-center gap-2 text-xs text-[#F3DC8C]">
                <Clock className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>{VENUE_CONTACT_INFO.operatingHours}</span>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-2.5 text-sm">
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
                Pages
              </div>
              <ul className="space-y-2 text-xs sm:text-sm">
                <li>
                  <Link href="/" className="hover:text-white">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-white">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/halls" className="hover:text-white">
                    Halls &amp; Rates
                  </Link>
                </li>
                <li>
                  <Link href="/packages" className="hover:text-white">
                    Packages
                  </Link>
                </li>
                <li>
                  <Link href="/gallery" className="hover:text-white">
                    Gallery &amp; FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-2.5 text-xs sm:text-sm">
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
                Event Desk
              </div>
              <ul className="space-y-2">
                <li>
                  <a
                    href={`tel:${VENUE_CONTACT_INFO.primaryPhoneE164}`}
                    className="inline-flex items-center gap-2 hover:text-white"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>{VENUE_CONTACT_INFO.primaryPhoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${VENUE_CONTACT_INFO.secondaryPhoneE164}`}
                    className="inline-flex items-center gap-2 hover:text-white"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>{VENUE_CONTACT_INFO.secondaryPhoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${VENUE_CONTACT_INFO.email}`}
                    className="inline-flex items-center gap-2 hover:text-white break-all"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>{VENUE_CONTACT_INFO.email}</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
                Rate Updates
              </div>
              {subscribed ? (
                <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3 flex items-center gap-2 text-xs text-emerald-200">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>Subscribed for venue updates.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleNewsletterSubmit}
                  className="flex rounded-full border border-white/15 bg-white/5 p-1"
                >
                  <label htmlFor="footer-newsletter" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-newsletter"
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Your email"
                    className="min-w-0 flex-1 bg-transparent px-3 py-1.5 text-xs text-white placeholder:text-slate-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="inline-flex items-center gap-1 rounded-full bg-[#D4AF37] px-3.5 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-[#C59B27]"
                  >
                    <Send className="h-3 w-3" />
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="mt-10 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
            <p>© 2026 Chida Event Centre, Utako, Abuja.</p>
            <p>
              Engineered by{" "}
              <span className="font-semibold text-[#D4AF37]">
                RUSMA DIGITAL LINKS LTD
              </span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
