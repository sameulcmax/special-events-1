/**
 * ─────────────────────────────────────────────────────────────
 *  SPECIAL EVENTS CHANNEL — Editable site content
 *  All headlines, descriptions and image URLs live here so the
 *  client can update copy in one place.
 * ─────────────────────────────────────────────────────────────
 */

export type PageId = "home" | "about" | "coverage" | "advertising";

export const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Us" },
  { id: "coverage", label: "Event Coverage" },
  { id: "advertising", label: "Advertising" },
];

export const PAGE_META: Record<PageId, { title: string; description: string }> = {
  home: {
    title: "Special Events Channel — Discover the World Behind Extraordinary Events",
    description:
      "Welcome to Special Events Channel — your connection to some of the most exciting events, meetings, conferences and experiences across the special events industry.",
  },
  about: {
    title: "About Us — Special Events Channel",
    description:
      "Discover the world of special events, meetings, conferences and extraordinary experiences through Special Events Channel.",
  },
  coverage: {
    title: "Event Coverage — Special Events Channel",
    description:
      "From hotel and resort openings to major conventions, arenas, award ceremonies and benefit galas, discover the diverse experiences that make the events industry extraordinary.",
  },
  advertising: {
    title: "Advertising — Special Events Channel",
    description:
      "Connect your brand with audiences interested in the special events industry, conventions, hospitality, venues and professional experiences.",
  },
};

/** Build a high-quality Pexels image URL at a requested width. */
const px = (id: number, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

/* ── Homepage hero slider ─────────────────────────────────── */
export interface Slide {
  eyebrow: string;
  headline: string;
  headlineAccent: string;
  description: string;
  buttonLabel: string;
  target: PageId;
  image: string;
  imageAlt: string;
}

export const HERO_SLIDES: Slide[] = [
  {
    eyebrow: "Special Events Channel",
    headline: "Discover the World Behind",
    headlineAccent: "Extraordinary Events.",
    description:
      "Welcome to Special Events Channel — your connection to some of the most exciting events, meetings, conferences and experiences across the special events industry.",
    buttonLabel: "Explore Event Coverage",
    target: "coverage",
    image: px(15448073, 1920),
    imageAlt: "Crowded conference hall with a diverse audience listening to a speaker",
  },
  {
    eyebrow: "Mega-Events & Experiences",
    headline: "Where Remarkable Experiences",
    headlineAccent: "Take Center Stage.",
    description:
      "From spectacular venue openings to major conventions and memorable celebrations, explore the experiences shaping the world of special events.",
    buttonLabel: "Explore Our Coverage",
    target: "coverage",
    image: px(761543, 1920),
    imageAlt: "Spectacular stadium event with an energetic crowd under evening lights",
  },
  {
    eyebrow: "Venues & Hospitality",
    headline: "The People, Places & Experiences",
    headlineAccent: "Behind the Industry.",
    description:
      "Discover the events, venues and professional experiences that bring the special events industry to life.",
    buttonLabel: "About Special Events Channel",
    target: "about",
    image: px(12387870, 1920),
    imageAlt: "Luxury resort at night with an illuminated pool and palm-lined grounds",
  },
];

/* ── Event categories (Home — 6) ──────────────────────────── */
export interface Category {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const HOME_CATEGORIES: Category[] = [
  {
    title: "Hotel & Resort Openings",
    description: "Discover the experiences behind the opening of remarkable hotels and resorts.",
    image: px(8312027, 1400),
    imageAlt: "Spacious modern hotel lobby with elegant decor and marble floors",
  },
  {
    title: "Mega-Events & Conventions",
    description: "Explore large-scale gatherings, conventions and professional events.",
    image: px(15448073, 1400),
    imageAlt: "Crowded conference hall with a diverse audience listening to a speaker",
  },
  {
    title: "Arenas & Stadiums",
    description: "Showcase the venues and experiences that bring thousands of people together.",
    image: px(39757690, 1400),
    imageAlt: "Crowd filling a vibrant stadium at night under bright lights",
  },
  {
    title: "Auto Shows",
    description: "Explore automobile exhibitions, showcases and automotive event experiences.",
    image: px(15639655, 1400),
    imageAlt: "Classic car showcased at a nighttime auto exhibition with a crowd",
  },
  {
    title: "Award Ceremonies",
    description: "Discover prestigious celebrations and recognition events.",
    image: px(17315427, 1400),
    imageAlt: "Luxurious banquet hall with elegant floral arrangements and a grand chandelier",
  },
  {
    title: "Benefit Galas",
    description: "Explore fundraising events, charitable occasions and memorable gatherings.",
    image: px(16120243, 1400),
    imageAlt: "Luxurious banquet hall prepared with floral centerpieces for a gala celebration",
  },
];

/* ── Event categories (Coverage page — 7) ─────────────────── */
export const COVERAGE_CATEGORIES: Category[] = [
  {
    title: "Hotel & Resort Openings",
    description: "Explore grand openings, hospitality experiences and new destinations.",
    image: px(14036251, 1400),
    imageAlt: "Luxurious hotel reception area with intricate design",
  },
  {
    title: "Mega-Events & Conventions",
    description: "Discover large-scale conventions, conferences and major gatherings.",
    image: px(15362127, 1400),
    imageAlt: "Diverse crowd raising hands during an indoor event",
  },
  {
    title: "Arenas",
    description: "Explore major venues, event environments and large-scale experiences.",
    image: px(3025096, 1400),
    imageAlt: "Vibrant crowd enjoying a live event in a large arena at night",
  },
  {
    title: "Stadiums",
    description: "Experience the scale and atmosphere of landmark stadium events.",
    image: px(40812891, 1400),
    imageAlt: "Large crowd enjoying an event at a well-lit stadium at night",
  },
  {
    title: "Auto Shows",
    description: "Showcase automobile exhibitions, vehicle presentations and automotive events.",
    image: px(12712474, 1400),
    imageAlt: "Modern car exhibition showcasing vehicles at a stylish venue",
  },
  {
    title: "Award Ceremonies",
    description: "Explore recognition events, award presentations and memorable celebrations.",
    image: px(33162637, 1400),
    imageAlt: "Red carpet entrance prepared for a prestigious award event",
  },
  {
    title: "Benefit Galas",
    description: "Discover charitable events, fundraising galas and special occasions.",
    image: px(16120220, 1400),
    imageAlt: "Elegant indoor reception with refined table settings and ambient lighting",
  },
];

/* ── Shared imagery ───────────────────────────────────────── */
export const IMAGES = {
  aboutSplit: px(33565506, 1400),
  aboutSplitAlt: "Live event production with sound engineering setup and performers on stage",
  aboutHero: px(30831640, 1920),
  aboutHeroAlt: "Dramatic event stage illuminated by vibrant lights",
  coverageHero: px(15362148, 1920),
  coverageHeroAlt: "Large illuminated stadium filled with spectators",
  advertisingHero: px(16120263, 1920),
  advertisingHeroAlt: "Elegant event venue with dazzling lights and large screens",
  advertisingSplit: px(34623526, 1400),
  advertisingSplitAlt: "Professionals in conversation at an indoor business event",
};
