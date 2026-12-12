"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { VENUE_CONTACT_INFO } from "@/data/mockVenueData";

const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Halls", href: "/halls" },
  { label: "Packages", href: "/packages" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const bookHref = pathname === "/" ? "#booking" : "/contact#booking";

  return (
    <header className="sticky top-0 z-40 bg-[#0F172A]/95 backdrop-blur-md border-b border-white/[0.08] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-4">
          {/* Eventify-style Wordmark with Gold Orb */}
          <Link href="/" className="flex items-center gap-2 group shrink-0">
            <span className="font-display text-xl sm:text-2xl font-bold tracking-[0.06em] text-white uppercase">
              CHIDA
            </span>
            <span
              aria-hidden="true"
              className="h-3.5 w-3.5 rounded-full bg-gradient-to-br from-[#F3DC8C] via-[#D4AF37] to-[#8C6A11] shadow-sm shadow-[#D4AF37]/40"
            />
            <span className="hidden sm:inline-block text-[10px] uppercase tracking-[0.22em] text-slate-400 pl-1.5 border-l border-white/15">
              Event Centre
            </span>
          </Link>

          {/* Centered Uppercase Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8 text-xs font-semibold uppercase tracking-[0.16em]"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 transition-colors whitespace-nowrap ${
                    active
                      ? "text-[#D4AF37]"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-[#D4AF37]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Quick Call + Gold Pill CTA */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <a
              href={`tel:${VENUE_CONTACT_INFO.primaryPhoneE164}`}
              aria-label={`Call ${VENUE_CONTACT_INFO.primaryPhoneDisplay}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-slate-300 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
              title={VENUE_CONTACT_INFO.primaryPhoneDisplay}
            >
              <Phone className="h-4 w-4" />
            </a>
            <Link
              href={bookHref}
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B88E22] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0F172A] shadow-md shadow-[#D4AF37]/20 hover:brightness-110 transition-all"
            >
              Book a Hall
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center rounded-lg border border-white/15 p-2 text-slate-200 hover:bg-white/10"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0F172A] px-4 py-5 space-y-4">
          <nav className="flex flex-col space-y-2.5 text-xs font-semibold uppercase tracking-[0.16em]">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={`py-2 border-b border-white/5 ${
                pathname === "/" ? "text-[#D4AF37]" : "text-slate-200"
              }`}
            >
              Home
            </Link>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`py-2 border-b border-white/5 ${
                  isActive(link.href) ? "text-[#D4AF37]" : "text-slate-200"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <a
              href={`tel:${VENUE_CONTACT_INFO.primaryPhoneE164}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-xs font-semibold text-white"
            >
              <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
              {VENUE_CONTACT_INFO.primaryPhoneDisplay}
            </a>
            <Link
              href={bookHref}
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B88E22] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0F172A]"
            >
              Book a Hall
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
