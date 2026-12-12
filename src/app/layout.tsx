import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { VENUE_CONTACT_INFO } from "@/data/mockVenueData";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://chidaeventcentre.com"
  ),
  title:
    "Chida Event Centre, Utako Abuja | Grand Conferences, Luxury Weddings & Landmark Venues",
  description:
    "Official booking & venue guide for Chida Event Centre in Utako District, Abuja. 15 versatile halls up to 3,000 seats (8,000+ complex capacity), transparent published rates, and 210+ adjacent suites at Chida International Hotel.",
  keywords: [
    "Chida Event Centre Abuja",
    "Event venues in Utako Abuja",
    "Wedding halls in Abuja",
    "Conference centres in Abuja",
    "Chida International Hotel",
    "3000 capacity auditorium Abuja",
    "Banquet hall Utako Abuja",
  ],
  openGraph: {
    title: "Chida Event Centre | Abuja’s Premier Landmark Event Destination",
    description:
      "From 3,000-seat international conferences to unforgettable 1,200-guest luxury weddings in the heart of Utako, Abuja.",
    type: "website",
    locale: "en_NG",
    siteName: "Chida Event Centre",
    images: [
      {
        url: "/images/hero-auditorium.jpg",
        width: 1200,
        height: 675,
        alt: "Chida Event Centre Grand Chandelier Auditorium in Utako, Abuja",
      },
    ],
  },
};

const eventVenueJsonLd = {
  "@context": "https://schema.org",
  "@type": "EventVenue",
  name: VENUE_CONTACT_INFO.venueName,
  description: VENUE_CONTACT_INFO.tagline,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Plot 224, 226 P.O.W. Mafemi Crescent, Utako District",
    addressLocality: "Abuja",
    addressRegion: "FCT",
    postalCode: "900108",
    addressCountry: "NG",
  },
  telephone: VENUE_CONTACT_INFO.primaryPhoneE164,
  email: VENUE_CONTACT_INFO.email,
  openingHours: "Mo-Su 00:00-23:59",
  maximumAttendeeCapacity: 8000,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: VENUE_CONTACT_INFO.googleRating,
    reviewCount: 2100,
  },
  parentOrganization: {
    "@type": "Hotel",
    name: VENUE_CONTACT_INFO.parentBrand,
    foundingDate: "2003-11-27",
  },
  hasMap: VENUE_CONTACT_INFO.googleMapsUrl,
  sameAs: [VENUE_CONTACT_INFO.instagramUrl],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#0F172A] selection:bg-[#D4AF37]/30 selection:text-[#0F172A]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventVenueJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
