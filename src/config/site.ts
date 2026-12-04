import type { SiteConfig } from "@/types";

/**
 * Temporary studio configuration & editorial copy for the design prototype.
 * All names, navigation anchors, and photography assets are placeholders
 * pending final client approval and original media delivery.
 */
export const siteConfig: SiteConfig = {
  studioName: "Durai Brothers",
  studioSublabel: "Wedding Atelier",
  tagline: "Editorial Wedding Photography & Cinema",
  locations: "Chennai · Bengaluru · Destination",
  navLinks: [
    { index: "01", label: "Portfolio", href: "#portfolio" },
    { index: "02", label: "Films", href: "#films" },
    { index: "03", label: "Stories", href: "#stories" },
    { index: "04", label: "About", href: "#about" },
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
    primaryCtaHref: "#portfolio",
    locationTag: "Based in South India · Available Worldwide",
    image: {
      src: "/images/hero-wedding.jpg",
      alt: "Bride and groom walking together through a sunlit sandstone courtyard during golden hour",
      captionIndex: "01",
      captionTitle: "Featured Editorial — Aarav & Meera",
      captionLocation: "Chennai, India",
    },
  },
};
