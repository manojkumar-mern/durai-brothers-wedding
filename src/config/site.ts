import type { SiteConfig } from "@/types";

/**
 * Temporary studio configuration & editorial copy for the design prototype.
 * All names, navigation anchors, and photography assets are placeholders
 * pending final client approval and original media delivery.
 */
const studioLocations = "Salem · Chennai · Destination";

export const siteConfig: SiteConfig = {
  studioName: "Durai Brothers",
  studioSublabel: "Wedding Films",
  tagline: "Editorial Wedding Photography & Cinema",
  locations: studioLocations,
  navLinks: [
    { index: "01", label: "Portfolio", href: "/portfolio" },
    { index: "02", label: "About", href: "/about" },
    { index: "03", label: "Contact", href: "/contact" },
  ],
  ctaLink: {
    label: "Inquire",
    href: "#inquire",
  },
  hero: {
    eyebrow: "Editorial Wedding Photography & Cinema",
    headlinePrefix: "Timeless stories, told in",
    headlineEmphasis: "quiet light.",
    description:
      "Intimate celebrations documented with fine-art restraint, honest emotion, and an enduring sense of place.",
    primaryCtaLabel: "Explore Selected Works",
    primaryCtaHref: "#stories",
    locationTag: "South India · Worldwide",
    frames: [
      {
        src: "/images/hero-wedding.jpg",
        alt: "Bride and groom walking together through a sunlit sandstone courtyard during golden hour",
        captionIndex: "01",
        captionTitle: "Featured Editorial — Aarav & Meera",
        captionLocation: "Chennai, India",
        href: "/portfolio",
      },
      {
        src: "/images/hero-wedding-2.jpg",
        alt: "Bride in a champagne-gold silk saree standing beside carved teak pillars in soft morning light",
        captionIndex: "02",
        captionTitle: "Heritage Morning — Vikram & Ananya",
        captionLocation: "Chettinad, India",
        href: "/portfolio",
      },
      {
        src: "/images/hero-wedding-3.jpg",
        alt: "Bride and groom sharing a candid laugh in a twilight courtyard illuminated by warm brass oil lamps",
        captionIndex: "03",
        captionTitle: "Coastal Twilight — Karthik & Diya",
        captionLocation: "Mahabalipuram, India",
        href: "/portfolio",
      },
    ],
  },
  studioIntro: {
    eyebrow: "01 · Studio Philosophy",
    heading: "Quiet observation, crafted into lasting heirlooms.",
    body: "Durai Brothers is a wedding photography and cinema atelier built around unscripted presence. Rather than directing every moment, we watch closely for the fleeting glances, architectural light, and family warmth that make each celebration unmistakably yours.",
    secondaryBody:
      "Working across South India and destination venues worldwide, our team approaches every wedding with calm precision—delivering still frames and motion films that feel honest decades from now.",
    pillars: [
      { label: "Approach", value: "Candid & Editorial" },
      { label: "Mediums", value: "Stills & Cinema" },
      { label: "Commissions", value: "Limited Each Season" },
    ],
  },
  selectedStories: {
    eyebrow: "02 · Selected Stories",
    heading: "Featured Weddings",
    ctaLabel: "View Full Portfolio",
    ctaHref: "/portfolio",
    items: [
      {
        index: "01",
        couple: "Aarav & Meera",
        city: "Chennai",
        src: "/images/story-1.jpg",
        alt: "Portrait of Aarav and Meera laughing together during sunlit morning rituals",
        href: "/portfolio",
      },
      {
        index: "02",
        couple: "Vikram & Ananya",
        city: "Chettinad",
        src: "/images/story-2.jpg",
        alt: "Bridal portrait of Ananya in ivory silk beside tall carved courtyard doors",
        href: "/portfolio",
      },
      {
        index: "03",
        couple: "Rohan & Kavya",
        city: "Bengaluru",
        src: "/images/story-3.jpg",
        alt: "Candid portrait of Rohan and Kavya exchanging wedding garlands outdoors",
        href: "/portfolio",
      },
      {
        index: "04",
        couple: "Karthik & Diya",
        city: "Mahabalipuram",
        src: "/images/story-4.jpg",
        alt: "Evening portrait of Karthik and Diya walking hand-in-hand beneath warm lights",
        href: "/portfolio",
      },
    ],
  },
  services: {
    eyebrow: "03 · Services",
    heading: "Photography & Cinema",
    items: [
      {
        index: "01",
        medium: "Stillness",
        title: "Wedding Photography",
        description:
          "Editorial portraiture and unhurried documentary coverage shaped by natural light, texture, and genuine human emotion.",
        deliverables: "Multi-Day Coverage · Fine-Art Prints · Private Gallery",
        href: "/portfolio",
      },
      {
        index: "02",
        medium: "Motion",
        title: "Wedding Films",
        description:
          "Handcrafted cinema narratives woven from ambient sound, spoken vows, and the unscripted rhythm of your celebration.",
        deliverables: "Signature Highlight Film · Documentary Edit · Custom Score",
        href: "/portfolio",
      },
    ],
  },
  inquiryBand: {
    eyebrow: "04 · 2026 — 2027 Commissions",
    heading: "Planning your wedding?",
    description:
      "We take on a curated number of celebrations each season so every couple receives our complete creative focus. Share your dates and venue to check availability.",
    ctaLabel: "Inquire Now",
    ctaHref: "/contact",
    availabilityNote: `${studioLocations} Weddings Worldwide`,
  },
};
