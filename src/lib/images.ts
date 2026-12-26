export type PhotoVariant = { width: number; webp: string; avif: string };
export type Photo = {
  id: string;
  alt: string;
  width: number;
  height: number;
  fallback: string;
  variants: PhotoVariant[];
};

export const PHOTOS = {
  "brick-crack": {
    id: "brick-crack",
    alt: "Weathered red brick wall split by a long vertical crack",
    width: 960,
    height: 1440,
    fallback: "/images/brick-crack.jpg",
    variants: [
      { width: 480, webp: "/images/brick-crack-480.webp", avif: "/images/brick-crack-480.avif" },
      { width: 720, webp: "/images/brick-crack-720.webp", avif: "/images/brick-crack-720.avif" },
      { width: 960, webp: "/images/brick-crack-960.webp", avif: "/images/brick-crack-960.avif" },
    ],
  },
  "brick-house": {
    id: "brick-house",
    alt: "Two-story brick suburban house with a green front lawn and shrubs",
    width: 1200,
    height: 800,
    fallback: "/images/brick-house.jpg",
    variants: [
      { width: 480, webp: "/images/brick-house-480.webp", avif: "/images/brick-house-480.avif" },
      { width: 800, webp: "/images/brick-house-800.webp", avif: "/images/brick-house-800.avif" },
      { width: 1200, webp: "/images/brick-house-1200.webp", avif: "/images/brick-house-1200.avif" },
    ],
  },
  "city-house": {
    id: "city-house",
    alt: "Two-story brick house with a covered porch and a dry lawn",
    width: 1200,
    height: 675,
    fallback: "/images/city-house.jpg",
    variants: [
      { width: 480, webp: "/images/city-house-480.webp", avif: "/images/city-house-480.avif" },
      { width: 800, webp: "/images/city-house-800.webp", avif: "/images/city-house-800.avif" },
      { width: 1200, webp: "/images/city-house-1200.webp", avif: "/images/city-house-1200.avif" },
      { width: 1280, webp: "/images/city-house-1280.webp", avif: "/images/city-house-1280.avif" },
    ],
  },
  "clay-soil": {
    id: "clay-soil",
    alt: "Dry clay soil broken into hard plates by deep shrinkage cracks",
    width: 1200,
    height: 900,
    fallback: "/images/clay-soil.jpg",
    variants: [
      { width: 480, webp: "/images/clay-soil-480.webp", avif: "/images/clay-soil-480.avif" },
      { width: 800, webp: "/images/clay-soil-800.webp", avif: "/images/clay-soil-800.avif" },
      { width: 1200, webp: "/images/clay-soil-1200.webp", avif: "/images/clay-soil-1200.avif" },
    ],
  },
  "crack-inspect": {
    id: "crack-inspect",
    alt: "Hand holding a metal ruler beside a wide vertical crack in a red brick wall",
    width: 1152,
    height: 864,
    fallback: "/images/crack-inspect.jpg",
    variants: [
      { width: 480, webp: "/images/crack-inspect-480.webp", avif: "/images/crack-inspect-480.avif" },
      { width: 800, webp: "/images/crack-inspect-800.webp", avif: "/images/crack-inspect-800.avif" },
      { width: 1152, webp: "/images/crack-inspect-1152.webp", avif: "/images/crack-inspect-1152.avif" },
    ],
  },
  "crawl-space": {
    id: "crawl-space",
    alt: "Crawl space under a house showing wood floor joists, brick and concrete piers, and a bare dirt floor",
    width: 1152,
    height: 864,
    fallback: "/images/crawl-space.jpg",
    variants: [
      { width: 480, webp: "/images/crawl-space-480.webp", avif: "/images/crawl-space-480.avif" },
      { width: 800, webp: "/images/crawl-space-800.webp", avif: "/images/crawl-space-800.avif" },
      { width: 1152, webp: "/images/crawl-space-1152.webp", avif: "/images/crawl-space-1152.avif" },
    ],
  },
  "drain-pipe": {
    id: "drain-pipe",
    alt: "Metal downspout dripping water onto wet pavement beside a concrete foundation wall",
    width: 960,
    height: 1437,
    fallback: "/images/drain-pipe.jpg",
    variants: [
      { width: 480, webp: "/images/drain-pipe-480.webp", avif: "/images/drain-pipe-480.avif" },
      { width: 720, webp: "/images/drain-pipe-720.webp", avif: "/images/drain-pipe-720.avif" },
      { width: 960, webp: "/images/drain-pipe-960.webp", avif: "/images/drain-pipe-960.avif" },
    ],
  },
  "drainage": {
    id: "drainage",
    alt: "Downspout dripping into standing muddy water beside a concrete foundation wall",
    width: 1152,
    height: 864,
    fallback: "/images/drainage.jpg",
    variants: [
      { width: 480, webp: "/images/drainage-480.webp", avif: "/images/drainage-480.avif" },
      { width: 800, webp: "/images/drainage-800.webp", avif: "/images/drainage-800.avif" },
      { width: 1152, webp: "/images/drainage-1152.webp", avif: "/images/drainage-1152.avif" },
    ],
  },
  "hero-house": {
    id: "hero-house",
    alt: "Single-story brick house beside a yard of dry, cracked clay soil",
    width: 1200,
    height: 675,
    fallback: "/images/hero-house.jpg",
    variants: [
      { width: 480, webp: "/images/hero-house-480.webp", avif: "/images/hero-house-480.avif" },
      { width: 800, webp: "/images/hero-house-800.webp", avif: "/images/hero-house-800.avif" },
      { width: 1200, webp: "/images/hero-house-1200.webp", avif: "/images/hero-house-1200.avif" },
      { width: 1280, webp: "/images/hero-house-1280.webp", avif: "/images/hero-house-1280.avif" },
    ],
  },
  "pier-beam-house": {
    id: "pier-beam-house",
    alt: "Raised white house on brick piers, with an open crawl space underneath",
    width: 1152,
    height: 864,
    fallback: "/images/pier-beam-house.jpg",
    variants: [
      { width: 480, webp: "/images/pier-beam-house-480.webp", avif: "/images/pier-beam-house-480.avif" },
      { width: 800, webp: "/images/pier-beam-house-800.webp", avif: "/images/pier-beam-house-800.avif" },
      { width: 1152, webp: "/images/pier-beam-house-1152.webp", avif: "/images/pier-beam-house-1152.avif" },
    ],
  },
  "pier-install": {
    id: "pier-install",
    alt: "Concrete pier sections stacked in a trench beside a house foundation, with work gloves and a digging bar nearby",
    width: 1152,
    height: 864,
    fallback: "/images/pier-install.jpg",
    variants: [
      { width: 480, webp: "/images/pier-install-480.webp", avif: "/images/pier-install-480.avif" },
      { width: 800, webp: "/images/pier-install-800.webp", avif: "/images/pier-install-800.avif" },
      { width: 1152, webp: "/images/pier-install-1152.webp", avif: "/images/pier-install-1152.avif" },
    ],
  },
  "sticking-door": {
    id: "sticking-door",
    alt: "White interior door sitting unevenly in its frame, with a gap at the top and a crack in the wall above",
    width: 1152,
    height: 864,
    fallback: "/images/sticking-door.jpg",
    variants: [
      { width: 480, webp: "/images/sticking-door-480.webp", avif: "/images/sticking-door-480.avif" },
      { width: 800, webp: "/images/sticking-door-800.webp", avif: "/images/sticking-door-800.avif" },
      { width: 1152, webp: "/images/sticking-door-1152.webp", avif: "/images/sticking-door-1152.avif" },
    ],
  },
  "wall-step-crack": {
    id: "wall-step-crack",
    alt: "Large crack running from concrete steps up through a painted exterior wall",
    width: 960,
    height: 1440,
    fallback: "/images/wall-step-crack.jpg",
    variants: [
      { width: 480, webp: "/images/wall-step-crack-480.webp", avif: "/images/wall-step-crack-480.avif" },
      { width: 720, webp: "/images/wall-step-crack-720.webp", avif: "/images/wall-step-crack-720.avif" },
      { width: 960, webp: "/images/wall-step-crack-960.webp", avif: "/images/wall-step-crack-960.avif" },
    ],
  },
} as const satisfies Record<string, Photo>;

export type PhotoId = keyof typeof PHOTOS;

export const SERVICE_PHOTOS: Record<string, PhotoId> = {
  "slab-foundation-repair": "pier-install",
  "pier-and-beam-repair": "pier-beam-house",
  "foundation-inspection": "crack-inspect",
  "crawl-space-repair": "crawl-space",
  "drainage-soil-issues": "drainage",
  "foundation-repair-cost": "pier-install",
};

const CITY_PHOTO_IDS: PhotoId[] = ["city-house", "brick-house", "pier-beam-house", "hero-house"];

export function photoForCity(slug: string): Photo {
  let hash = 0;
  for (const char of slug) hash = (hash * 33 + char.charCodeAt(0)) >>> 0;
  return PHOTOS[CITY_PHOTO_IDS[hash % CITY_PHOTO_IDS.length]];
}

export function srcSet(photo: Photo, format: "webp" | "avif"): string {
  return photo.variants.map((variant) => `${variant[format]} ${variant.width}w`).join(", ");
}
