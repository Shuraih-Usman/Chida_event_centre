import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeroHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
}

export function PageHeroHeader({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
}: PageHeroHeaderProps) {
  return (
    <section className="relative bg-[#0F172A] text-white border-b border-[#D4AF37]/30 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-medium text-slate-300 mb-4"
        >
          <Link href="/" className="hover:text-[#D4AF37] transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#D4AF37]" />
          <span className="text-[#F3DC8C]">{breadcrumbLabel}</span>
        </nav>

        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
          {eyebrow}
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-white max-w-3xl leading-tight">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
}
