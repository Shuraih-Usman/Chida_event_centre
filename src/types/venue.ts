export type SeatingStyle = "theatre" | "banquet" | "classroom";

export type HallCategory = "flagship" | "executive";

export type EventTypeOption =
  | "Wedding"
  | "Conference"
  | "Gala"
  | "Concert"
  | "Seminar"
  | "Other";

export type GuestRangeFilter =
  | "all"
  | "under-100"
  | "100-500"
  | "500-1500"
  | "1500-plus";

export interface HallCapacities {
  theatre: number;
  banquet: number;
  classroom: number;
}

export interface Hall {
  id: string;
  slug: string;
  name: string;
  category: HallCategory;
  floorLocation: string;
  capacities: HallCapacities;
  dailyRateNgn: number;
  bestSuitedFor: string;
  eventTypes: EventTypeOption[];
  features: string[];
  description: string;
  image: string;
  isFeatured?: boolean;
}

export interface Amenity {
  id: string;
  title: string;
  description: string;
  iconName:
    | "Users"
    | "Building2"
    | "Zap"
    | "Mic2"
    | "Armchair"
    | "ShieldCheck";
  highlight: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  eventType: string;
  rating: number;
  quote: string;
  highlightTag: string;
}

export interface EventShowcaseCategory {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  description: string;
  recommendedHalls: string[];
  highlights: string[];
  image: string;
  defaultEventType: EventTypeOption;
}

export interface PackageTier {
  id: string;
  name: string;
  tagline: string;
  priceLabel: string;
  priceSubtext: string;
  recommendedHallId: string;
  defaultEventType: EventTypeOption;
  featured?: boolean;
  badge?: string;
  includes: string[];
  ctaLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: "Capacity & Setup" | "Pricing & Booking" | "Hotel & Logistics";
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Auditorium & Galas" | "Weddings" | "Conferences" | "Hotel & Penthouse";
  hallName: string;
  caption: string;
  image: string;
  span?: "wide" | "normal";
}

export interface DiningVenue {
  name: string;
  detail: string;
}

export interface VenueContactInfo {
  venueName: string;
  parentBrand: string;
  establishedDate: string;
  chairman: string;
  tagline: string;
  primaryAddress: string;
  adjacentAccess: string;
  primaryPhoneDisplay: string;
  primaryPhoneE164: string;
  whatsappNumber: string;
  secondaryPhoneDisplay: string;
  secondaryPhoneE164: string;
  email: string;
  instagramHandle: string;
  instagramUrl: string;
  operatingHours: string;
  googleRating: number;
  googleReviewCountLabel: string;
  googleMapsUrl: string;
  landmarks: { name: string; distance: string }[];
}

export interface BookingAddOns {
  hotelRoomBlock: boolean;
  inHouseCatering: boolean;
  avStagePackage: boolean;
}

export interface BookingInquiry {
  fullName: string;
  organization?: string;
  phone: string;
  email: string;
  eventType: EventTypeOption;
  preferredHallId: string;
  guestCount: number;
  eventDate: string;
  numberOfDays: number;
  addOns: BookingAddOns;
  notes?: string;
}

export interface BookingQuoteResponse {
  referenceId: string;
  hallId: string;
  hallName: string;
  baseHallRateNgn: number;
  numberOfDays: number;
  multiDayDiscountApplied: boolean;
  discountAmountNgn: number;
  addOnsEstimateNgn: number;
  estimatedTotalNgn: number;
  status: "received" | "pending_confirmation";
  submittedAt: string;
}

export interface AvailabilityCheckResult {
  date: string;
  hallId: string;
  hallName: string;
  available: boolean;
  statusMessage: string;
  note?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  meta?: {
    total?: number;
    source: "mock" | "api";
  };
}
