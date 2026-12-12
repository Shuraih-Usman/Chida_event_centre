import type {
  Amenity,
  DiningVenue,
  EventShowcaseCategory,
  FaqItem,
  GalleryItem,
  Hall,
  PackageTier,
  Testimonial,
  VenueContactInfo,
} from "@/types/venue";

export const VENUE_CONTACT_INFO: VenueContactInfo = {
  venueName: "Chida Event Centre",
  parentBrand: "Chida International Hotel",
  establishedDate: "November 27, 2003",
  chairman: "Chief Sir Gabriel Agada",
  tagline:
    "Abuja’s Premier Destination for Grand Conferences, Weddings & Landmark Events",
  primaryAddress:
    "Plot 224, 226 P.O.W. Mafemi Crescent, Utako District, Abuja 900108, FCT, Nigeria",
  adjacentAccess:
    "Plot 224, Solomon Lar Way / Plot 1039 Ahmadu Bello Way axis, Utako, Abuja (Dual road access from front and rear streets)",
  primaryPhoneDisplay: "+234 810 071 8883",
  primaryPhoneE164: "+2348100718883",
  whatsappNumber: "2348100718883",
  secondaryPhoneDisplay: "+234 907 178 7552",
  secondaryPhoneE164: "+2349071787552",
  email: "info@chidahotelinternational.com",
  instagramHandle: "@chidaeventcentre",
  instagramUrl: "https://www.instagram.com/chidaeventcentre/",
  operatingHours: "Open 24 Hours (Monday – Sunday)",
  googleRating: 4.5,
  googleReviewCountLabel: "2,100+",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Chida+Event+Centre+Utako+Abuja",
  landmarks: [
    { name: "Jabi Lake Mall", distance: "5 mins drive" },
    { name: "Utako Motor Park", distance: "3 mins drive" },
    { name: "Daily Trust Headquarters", distance: "3 mins drive" },
    { name: "Ahmadu Bello Way & Solomon Lar Way", distance: "Direct dual access" },
    { name: "Central Business District (CBD)", distance: "10 mins drive" },
    { name: "Nnamdi Azikiwe International Airport", distance: "30 mins drive" },
  ],
};

export const HALLS_DATA: Hall[] = [
  {
    id: "main-auditorium",
    slug: "main-auditorium",
    name: "Main Auditorium",
    category: "flagship",
    floorLocation: "Flagship Event Centre • Ground & U-Shaped Gallery Levels",
    capacities: {
      theatre: 3000,
      banquet: 1200,
      classroom: 600,
    },
    dailyRateNgn: 8000000,
    bestSuitedFor:
      "Mega conferences, conventions, concerts, grand weddings, exhibitions",
    eventTypes: ["Conference", "Concert", "Wedding", "Gala"],
    features: [
      "U-shaped gallery overflow",
      "Built-in elevated stage",
      "Grand crystal chandeliers",
      "Dual-road entry & exit",
      "Lifts & escalators",
    ],
    description:
      "Our crown jewel auditorium engineered for Abuja’s largest conventions, international summits, and 1,200-guest luxury wedding receptions, complete with an elevated stage and panoramic U-shaped gallery.",
    image: "/images/hero-auditorium.jpg",
    isFeatured: true,
  },
  {
    id: "banquet-hall",
    slug: "banquet-hall",
    name: "Banquet Hall",
    category: "flagship",
    floorLocation: "Flagship Event Centre • Grand Ballroom Wing",
    capacities: {
      theatre: 2000,
      banquet: 1000,
      classroom: 500,
    },
    dailyRateNgn: 6500000,
    bestSuitedFor:
      "Luxury wedding receptions, gala dinners, award nights, AGMs",
    eventTypes: ["Wedding", "Gala", "Conference"],
    features: [
      "Bespoke chandelier lighting",
      "In-house banquet tables & chairs",
      "Central air conditioning",
      "VIP bridal / speaker green room access",
    ],
    description:
      "Designed for high-society receptions, black-tie award dinners, and annual general meetings, featuring luminous chandeliers, pillar-conscious sightlines, and direct catering service corridors.",
    image: "/images/banquet-wedding.jpg",
    isFeatured: true,
  },
  {
    id: "hall-1",
    slug: "hall-1",
    name: "Hall 1",
    category: "flagship",
    floorLocation: "Flagship Event Centre • Level 1",
    capacities: {
      theatre: 700,
      banquet: 400,
      classroom: 350,
    },
    dailyRateNgn: 3500000,
    bestSuitedFor:
      "Medium-to-large weddings, corporate seminars, product launches",
    eventTypes: ["Wedding", "Conference", "Seminar", "Gala"],
    features: [
      "Elevated stage platform",
      "PA sound & wireless mics",
      "Mood & chandelier lighting",
      "Dedicated pre-function foyer",
    ],
    description:
      "A versatile mid-to-large flagship hall ideal for 400-guest luxury wedding banquets, corporate product unveilings, and multi-session conferences with seamless escalator access.",
    image: "/images/banquet-wedding.jpg",
    isFeatured: true,
  },
  {
    id: "hall-2",
    slug: "hall-2",
    name: "Hall 2",
    category: "flagship",
    floorLocation: "Flagship Event Centre • Level 1",
    capacities: {
      theatre: 500,
      banquet: 250,
      classroom: 120,
    },
    dailyRateNgn: 2500000,
    bestSuitedFor:
      "Traditional weddings, corporate trainings, banquets",
    eventTypes: ["Wedding", "Seminar", "Conference", "Gala"],
    features: [
      "Flexible stage setup",
      "Acoustic wall treatments",
      "High-speed Wi-Fi",
      "Standby generator backup",
    ],
    description:
      "An intimate yet commanding space favored for vibrant traditional weddings, executive capacity-building workshops, and celebratory dinners.",
    image: "/images/conference-hall.jpg",
  },
  {
    id: "hall-3",
    slug: "hall-3",
    name: "Hall 3",
    category: "flagship",
    floorLocation: "Flagship Event Centre • Level 2",
    capacities: {
      theatre: 300,
      banquet: 200,
      classroom: 75,
    },
    dailyRateNgn: 2000000,
    bestSuitedFor:
      "Engagement ceremonies, workshops, VIP dinners",
    eventTypes: ["Wedding", "Seminar", "Gala"],
    features: [
      "Passenger lift & escalator access",
      "Mood lighting controls",
      "Banquet furniture included",
      "Climate controlled",
    ],
    description:
      "Refined and well-proportioned for family engagement ceremonies, donor roundtables, and private milestone dinners.",
    image: "/images/banquet-wedding.jpg",
  },
  {
    id: "hall-4-upper-floor",
    slug: "hall-4-upper-floor",
    name: "Hall 4 (Upper Floor)",
    category: "flagship",
    floorLocation: "Flagship Event Centre • Upper Floor",
    capacities: {
      theatre: 150,
      banquet: 100,
      classroom: 100,
    },
    dailyRateNgn: 800000,
    bestSuitedFor:
      "Breakout sessions, private parties, executive briefings",
    eventTypes: ["Seminar", "Conference", "Other"],
    features: [
      "Quiet upper-level privacy",
      "Classroom & boardroom ready",
      "Passenger lift access",
      "High-speed Wi-Fi",
    ],
    description:
      "Situated on the upper floor for focused executive briefings, parallel conference tracks, and private celebrations away from main concourse foot traffic.",
    image: "/images/conference-hall.jpg",
  },
  {
    id: "penthouse-hall",
    slug: "penthouse-hall",
    name: "Penthouse Hall",
    category: "executive",
    floorLocation: "Chida Complex • Top Floor Panoramic Level",
    capacities: {
      theatre: 300,
      banquet: 120,
      classroom: 100,
    },
    dailyRateNgn: 1500000,
    bestSuitedFor:
      "Exclusive cocktail receptions, rooftop-view dinners, VIP launches",
    eventTypes: ["Gala", "Wedding", "Conference"],
    features: [
      "Panoramic Utako skyline views",
      "Exclusive VIP elevator access",
      "Ambient architectural lighting",
      "Private cocktail terrace vibe",
    ],
    description:
      "An elevated penthouse sanctuary offering sweeping views of Utako for executive cocktail receptions, intimate after-parties, and prestige brand launches.",
    image: "/images/hotel-penthouse.jpg",
    isFeatured: true,
  },
  {
    id: "alex-koroma-hall",
    slug: "alex-koroma-hall",
    name: "Alex Koroma Hall",
    category: "executive",
    floorLocation: "Chida Complex • Executive Wing",
    capacities: {
      theatre: 250,
      banquet: 120,
      classroom: 70,
    },
    dailyRateNgn: 1000000,
    bestSuitedFor: "Corporate conferences, symposiums, lectures",
    eventTypes: ["Conference", "Seminar"],
    features: [
      "Dedicated podium & PA system",
      "Projector-ready walls",
      "Adjacent hotel lobby access",
      "Full climate control",
    ],
    description:
      "A distinguished conference hall tailored for policy symposiums, academic lectures, and corporate retreats requiring proximity to Chida International Hotel guest suites.",
    image: "/images/conference-hall.jpg",
  },
  {
    id: "coja-conference-hall",
    slug: "coja-conference-hall",
    name: "COJA Conference Hall",
    category: "executive",
    floorLocation: "Chida Complex • Executive Wing",
    capacities: {
      theatre: 250,
      banquet: 120,
      classroom: 70,
    },
    dailyRateNgn: 1000000,
    bestSuitedFor: "Diplomatic meetings, NGO workshops, board retreats",
    eventTypes: ["Conference", "Seminar"],
    features: [
      "Diplomatic-grade privacy",
      "High-speed Wi-Fi & AV support",
      "Delegate catering options",
      "24/7 uniformed security",
    ],
    description:
      "Preferred by NGOs, multilateral agencies, and ministries for multi-day workshops, diplomatic briefings, and institutional board retreats.",
    image: "/images/conference-hall.jpg",
  },
  {
    id: "wema-hall",
    slug: "wema-hall",
    name: "Wema Hall",
    category: "executive",
    floorLocation: "Chida Complex • Executive Suite Level",
    capacities: {
      theatre: 40,
      banquet: 30,
      classroom: 30,
    },
    dailyRateNgn: 350000,
    bestSuitedFor: "Executive training, strategy sessions",
    eventTypes: ["Seminar", "Conference"],
    features: [
      "Intimate boardroom ergonomics",
      "Proximity to Wema Bar",
      "High-speed Wi-Fi",
      "Uninterrupted power",
    ],
    description:
      "Compact and focused for C-suite strategy retreats, leadership coaching, and closed-door stakeholder sessions.",
    image: "/images/conference-hall.jpg",
  },
  {
    id: "au-hall",
    slug: "au-hall",
    name: "AU Hall",
    category: "executive",
    floorLocation: "Chida Complex • Executive Suite Level",
    capacities: {
      theatre: 35,
      banquet: 30,
      classroom: 25,
    },
    dailyRateNgn: 300000,
    bestSuitedFor: "Small seminars, committee meetings",
    eventTypes: ["Seminar", "Conference"],
    features: [
      "Quiet executive setting",
      "Flexible U-shape or classroom setup",
      "In-house furniture included",
      "Full air conditioning",
    ],
    description:
      "Ideal for committee sittings, technical working groups, and intimate professional certification seminars.",
    image: "/images/conference-hall.jpg",
  },
  {
    id: "open-sport-bar",
    slug: "open-sport-bar",
    name: "Open Sport Bar",
    category: "executive",
    floorLocation: "Chida Complex • Outdoor Leisure Deck",
    capacities: {
      theatre: 250,
      banquet: 150,
      classroom: 70,
    },
    dailyRateNgn: 300000,
    bestSuitedFor: "Informal mixers, after-parties, casual networking",
    eventTypes: ["Gala", "Other", "Concert"],
    features: [
      "Open-air social ambiance",
      "Bar & grill service ready",
      "Ambient evening lighting",
      "Ample parking access",
    ],
    description:
      "An airy, vibrant outdoor hospitality space built for post-conference networking mixers, birthday socials, and wedding after-parties.",
    image: "/images/hotel-penthouse.jpg",
  },
  {
    id: "syndicate-room-a",
    slug: "syndicate-room-a",
    name: "Syndicate Room A",
    category: "executive",
    floorLocation: "Chida Complex • Breakout Corridor",
    capacities: {
      theatre: 50,
      banquet: 40,
      classroom: 35,
    },
    dailyRateNgn: 300000,
    bestSuitedFor: "Conference breakout syndicate group",
    eventTypes: ["Seminar", "Conference"],
    features: [
      "Pairable with Main Auditorium",
      "Classroom tables & chairs included",
      "High-speed Wi-Fi",
      "Climate controlled",
    ],
    description:
      "Purpose-built conference breakout room supporting parallel syndicate workshops during large conventions.",
    image: "/images/conference-hall.jpg",
  },
  {
    id: "syndicate-room-b",
    slug: "syndicate-room-b",
    name: "Syndicate Room B",
    category: "executive",
    floorLocation: "Chida Complex • Breakout Corridor",
    capacities: {
      theatre: 30,
      banquet: 15,
      classroom: 30,
    },
    dailyRateNgn: 300000,
    bestSuitedFor: "Small breakout / VIP green room",
    eventTypes: ["Conference", "Wedding", "Other"],
    features: [
      "Private VIP holding lounge",
      "Close to flagship auditoriums",
      "Full air conditioning",
      "24/7 security access",
    ],
    description:
      "Versatile private room serving equally well as an intimate conference syndicate space or dedicated VIP/bridal green room.",
    image: "/images/conference-hall.jpg",
  },
  {
    id: "syndicate-room-c",
    slug: "syndicate-room-c",
    name: "Syndicate Room C",
    category: "executive",
    floorLocation: "Chida Complex • Breakout Corridor",
    capacities: {
      theatre: 30,
      banquet: 15,
      classroom: 30,
    },
    dailyRateNgn: 300000,
    bestSuitedFor: "Small breakout / secretariat office",
    eventTypes: ["Conference", "Seminar", "Other"],
    features: [
      "Event secretariat & press room ready",
      "High-speed Wi-Fi",
      "Backup power & AC",
      "Controlled corridor access",
    ],
    description:
      "Designed for conference secretariats, registration command centers, media briefings, and small syndicate teams.",
    image: "/images/conference-hall.jpg",
  },
];

export const AMENITIES_DATA: Amenity[] = [
  {
    id: "combined-capacity",
    title: "8,000+ Complex Capacity",
    description: "15 halls, U-shaped galleries, and syndicate breakout suites.",
    iconName: "Users",
    highlight: "15 Versatile Venues",
  },
  {
    id: "accessibility",
    title: "Lifts, Escalators & Dual Access",
    description:
      "Front and rear entry via P.O.W. Mafemi Crescent & Solomon Lar Way.",
    iconName: "Building2",
    highlight: "Zero Bottlenecks",
  },
  {
    id: "power-climate",
    title: "24/7 Power & Central AC",
    description:
      "Industrial standby generators, central climate control, and water plant.",
    iconName: "Zap",
    highlight: "100% Uptime",
  },
  {
    id: "av-lighting",
    title: "Stages, Chandeliers & AV",
    description:
      "Built-in stages, crystal chandeliers, PA sound systems, and high-speed Wi-Fi.",
    iconName: "Mic2",
    highlight: "Turnkey Production",
  },
  {
    id: "furniture",
    title: "In-House Furniture Included",
    description:
      "Banquet tables and chairs provided in-house for rapid event setup.",
    iconName: "Armchair",
    highlight: "Ready-to-Style",
  },
  {
    id: "security-parking",
    title: "Gated Parking & 24/7 Security",
    description:
      "Ample on-site compound parking, uniformed guards, and CCTV monitoring.",
    iconName: "ShieldCheck",
    highlight: "VIP Safety",
  },
];

export const HOTEL_DINING_VENUES: DiningVenue[] = [
  {
    name: "ECOWAS Restaurant",
    detail: "Signature Nigerian & Continental buffet and event catering",
  },
  {
    name: "Upper Room Restaurant",
    detail: "5th-floor à la carte fine dining for VIP guests & speakers",
  },
  {
    name: "Confluence Pool Bar & Wema Bar",
    detail: "Relaxed evening lounges for delegate networking",
  },
  {
    name: "Pastry & Lobby Shop, Salon & Gym",
    detail: "On-site grooming, fresh pastries, and wellness amenities",
  },
];

export const HOTEL_SUITE_TIERS: string[] = [
  "Presidential Suites",
  "Royal Suites",
  "Ambassadorial Suites",
  "Executive Plus Rooms",
];

export const EVENT_SHOWCASE_DATA: EventShowcaseCategory[] = [
  {
    id: "weddings",
    label: "Weddings & Receptions",
    title: "Opulent Abuja Weddings & Multi-Day Celebrations",
    subtitle: "From 200-guest traditional engagements to 1,200-guest white wedding banquets",
    description:
      "Celebrate your landmark union beneath grand crystal chandeliers with seamless transitions from traditional rites to formal dinner receptions—while out-of-town family rests steps away at Chida International Hotel.",
    recommendedHalls: ["Banquet Hall", "Main Auditorium", "Hall 1", "Hall 2", "Hall 3"],
    highlights: [
      "Banquet seating for up to 1,200 guests in a single hall",
      "Bridal green rooms & VIP family suites in adjacent hotel",
      "Dual-road access keeps motorcades & guest arrivals effortless",
    ],
    image: "/images/banquet-wedding.jpg",
    defaultEventType: "Wedding",
  },
  {
    id: "conferences",
    label: "Corporate Conferences & Summits",
    title: "Diplomatic Summits, AGMs & International Conferences",
    subtitle: "Plenary auditoriums paired with dedicated syndicate breakout rooms",
    description:
      "Trusted by ministries, NGOs, and blue-chip corporations for multi-track conferences. Combine our 3,000-seat Main Auditorium with COJA, Alex Koroma, and Syndicate Rooms A–C under one secure roof.",
    recommendedHalls: [
      "Main Auditorium",
      "Alex Koroma Hall",
      "COJA Conference Hall",
      "Syndicate Room A",
    ],
    highlights: [
      "Up to 3,000 theatre capacity + 600 classroom setup",
      "On-site delegate room blocks across 210+ luxury suites",
      "10 mins to Abuja CBD & 30 mins to Nnamdi Azikiwe Int'l Airport",
    ],
    image: "/images/conference-hall.jpg",
    defaultEventType: "Conference",
  },
  {
    id: "conventions",
    label: "Conventions & Concerts",
    title: "High-Capacity Religious Conventions & Live Concerts",
    subtitle: "Acoustic scale with U-shaped gallery overflow and crowd-smart egress",
    description:
      "Purpose-built for faith conventions, crusades, gospel concerts, and national assemblies requiring commanding stage presence, gallery seating, industrial backup power, and orderly dual-street dispersal.",
    recommendedHalls: ["Main Auditorium", "Banquet Hall", "Hall 1"],
    highlights: [
      "Built-in elevated stage & high-output PA sound readiness",
      "U-shaped upper gallery with clear sightlines",
      "24/7 operation with industrial standby generators",
    ],
    image: "/images/hero-auditorium.jpg",
    defaultEventType: "Concert",
  },
  {
    id: "galas",
    label: "Social Galas & Banquets",
    title: "Black-Tie Award Nights, Milestone Galas & VIP Launches",
    subtitle: "Architectural glamour from Grand Ballroom dinners to Penthouse cocktails",
    description:
      "Host unforgettable award ceremonies, alumni dinners, milestone birthdays, and rooftop-view VIP product launches with bespoke mood lighting and full hospitality support.",
    recommendedHalls: ["Banquet Hall", "Penthouse Hall", "Open Sport Bar", "Hall 3"],
    highlights: [
      "Panoramic Penthouse Hall for 120-guest cocktail receptions",
      "ECOWAS & Upper Room culinary teams available on-site",
      "Ample gated valet & guest parking inside Utako complex",
    ],
    image: "/images/hotel-penthouse.jpg",
    defaultEventType: "Gala",
  },
];

export const PACKAGE_TIERS_DATA: PackageTier[] = [
  {
    id: "executive-breakout",
    name: "Executive & Breakout Tier",
    tagline: "Ideal for board retreats, NGO workshops, and strategy seminars",
    priceLabel: "From ₦300,000",
    priceSubtext: "Per day • 25 – 250 guests",
    recommendedHallId: "coja-conference-hall",
    defaultEventType: "Seminar",
    includes: [
      "Choice of AU Hall, Wema Hall, COJA, Alex Koroma, or Syndicate Rooms",
      "Executive classroom or boardroom tables & seating",
      "High-speed Wi-Fi, PA microphone & projector readiness",
      "Uninterrupted generator power & central climate control",
      "Optional coffee breaks from ECOWAS Restaurant",
    ],
    ctaLabel: "Select Executive Tier",
  },
  {
    id: "grand-wedding-gala",
    name: "Grand Wedding & Gala Suite",
    tagline: "Signature chandelier-lit ballrooms for luxury Abuja receptions",
    priceLabel: "From ₦2,000,000",
    priceSubtext: "Per day • 200 – 1,000 banquet guests",
    recommendedHallId: "banquet-hall",
    defaultEventType: "Wedding",
    featured: true,
    badge: "Most Booked",
    includes: [
      "Choice of Banquet Hall, Hall 1, Hall 2, or Hall 3",
      "Grand crystal chandeliers & customizable mood lighting",
      "In-house banquet tables & chairs included",
      "Complimentary bridal / VIP holding suite access",
      "Dual-road Utako entry & 24/7 uniformed security",
    ],
    ctaLabel: "Book Wedding / Gala Hall",
  },
  {
    id: "summit-complex-buyout",
    name: "International Summit & Complex",
    tagline: "Full-scale plenary auditorium + breakout tracks + hotel room blocks",
    priceLabel: "From ₦8,000,000",
    priceSubtext: "Per day • Up to 3,000+ delegates",
    recommendedHallId: "main-auditorium",
    defaultEventType: "Conference",
    includes: [
      "Main Auditorium (3,000 Theatre) with U-shaped gallery",
      "10% Multi-Day Discount on 2+ day conferences & conventions",
      "Pairable Syndicate Rooms A–C & Executive Secretariat",
      "Preferential delegate blocks at 210-room Chida Int’l Hotel",
      "Dedicated technical production & airport transfer coordination",
    ],
    ctaLabel: "Configure Summit Package",
  },
];

export const GALLERY_ITEMS_DATA: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Main Auditorium Grand Plenary Setup",
    category: "Auditorium & Galas",
    hallName: "Main Auditorium",
    caption:
      "3,000-seat theatre and 1,200-guest banquet configuration beneath warm crystal chandeliers and a U-shaped upper gallery.",
    image: "/images/hero-auditorium.jpg",
    span: "wide",
  },
  {
    id: "gal-2",
    title: "Crystal Chandelier Wedding Reception",
    category: "Weddings",
    hallName: "Banquet Hall",
    caption:
      "Gold Chiavari seating, luminous floral centerpieces, and uninterrupted sightlines for up to 1,000 dinner guests.",
    image: "/images/banquet-wedding.jpg",
  },
  {
    id: "gal-3",
    title: "Diplomatic & Corporate Summit Theatre",
    category: "Conferences",
    hallName: "COJA Conference Hall",
    caption:
      "Acoustic wall paneling, dual stage screens, and executive seating engineered for high-level policy summits.",
    image: "/images/conference-hall.jpg",
  },
  {
    id: "gal-4",
    title: "Penthouse Lounge & Chida Hotel Complex",
    category: "Hotel & Penthouse",
    hallName: "Penthouse Hall",
    caption:
      "Rooftop cocktail receptions and 210+ adjacent luxury rooms & suites steps from every auditorium.",
    image: "/images/hotel-penthouse.jpg",
    span: "wide",
  },
];

export const FAQ_DATA: FaqItem[] = [
  {
    id: "faq-1",
    category: "Capacity & Setup",
    question:
      "What is the maximum capacity of Chida Event Centre for a single event or full complex?",
    answer:
      "Our Main Auditorium accommodates up to 3,000 guests in Theatre layout, 1,200 in Banquet layout, and 600 in Classroom layout. Across all 15 halls, U-shaped galleries, and syndicate suites in the Chida Complex, total combined capacity exceeds 8,000+ guests.",
  },
  {
    id: "faq-2",
    category: "Pricing & Booking",
    question:
      "Are tables, chairs, power, and air conditioning included in the published daily rates?",
    answer:
      "Yes. All published daily rack rates include in-house banquet tables and chairs, central air conditioning, industrial standby generator power, passenger lifts/escalators, and 24/7 uniformed security inside our gated compound.",
  },
  {
    id: "faq-3",
    category: "Hotel & Logistics",
    question:
      "How does Chida Event Centre avoid Abuja traffic congestion for large weddings and summits?",
    answer:
      "The complex features dual-road entry and exit—accessible from Plot 224, 226 P.O.W. Mafemi Crescent on the front axis and Solomon Lar Way / Ahmadu Bello Way on the rear axis—allowing motorcades and 3,000+ attendees to arrive and disperse smoothly.",
  },
  {
    id: "faq-4",
    category: "Hotel & Logistics",
    question:
      "Can out-of-town delegates or wedding guests stay directly inside the complex?",
    answer:
      "Yes. Chida Event Centre is an extension of the adjacent 210+ room Chida International Hotel (Presidential, Royal, Ambassadorial, and Executive Plus suites). We offer discounted group room blocks, plus on-site dining at ECOWAS Restaurant and Upper Room Restaurant.",
  },
  {
    id: "faq-5",
    category: "Pricing & Booking",
    question:
      "Do you offer multi-day conference discounts or custom multi-hall bundles?",
    answer:
      "Yes. Events spanning 2 or more days qualify for our 10% multi-day hall discount, and conference organizers pairing the Main Auditorium or Banquet Hall with Syndicate Rooms A–C receive tailored bundle quotes via our Utako Events Desk.",
  },
  {
    id: "faq-6",
    category: "Capacity & Setup",
    question:
      "How can we schedule a physical venue inspection or hold a date immediately?",
    answer:
      "Submit the Instant Quote & Availability form on this page or message our 24/7 Booking Desk directly on WhatsApp (+234 810 071 8883) or phone (+234 907 178 7552) to arrange a same-day walkthrough in Utako.",
  },
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "rev-1",
    author: "Dr. Amina Bello-Kano",
    role: "West Africa Policy Forum",
    eventType: "Main Auditorium",
    rating: 5,
    quote:
      "Hosting 2,400 delegates in Utako without gridlock was effortless thanks to dual-road access and rooms next door at Chida International Hotel.",
    highlightTag: "Dual-Road Access",
  },
  {
    id: "rev-2",
    author: "Tunde & Chisom Adeyemi",
    role: "Wedding Couple",
    eventType: "Banquet Hall",
    rating: 5,
    quote:
      "The crystal chandeliers, escalators, and central AC made our 1,000-guest reception unforgettable and effortless for every generation.",
    highlightTag: "Grand Chandeliers",
  },
  {
    id: "rev-3",
    author: "Engr. Chidi Nwosu",
    role: "National Convention Coordinator",
    eventType: "Complex-Wide",
    rating: 5,
    quote:
      "A 3,000-seat auditorium paired with executive breakout halls in one secure Utako compound, just 5 minutes from Jabi Lake Mall.",
    highlightTag: "Utako Location",
  },
];
