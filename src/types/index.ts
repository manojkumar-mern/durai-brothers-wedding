export interface NavLink {
  label: string;
  href: string;
  index: string;
}

export interface HeroContent {
  eyebrow: string;
  headlinePrefix: string;
  headlineEmphasis: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  locationTag: string;
  image: {
    src: string;
    alt: string;
    captionIndex: string;
    captionTitle: string;
    captionLocation: string;
  };
}

export interface SiteConfig {
  studioName: string;
  studioSublabel: string;
  tagline: string;
  locations: string;
  navLinks: NavLink[];
  ctaLink: {
    label: string;
    href: string;
  };
  hero: HeroContent;
}
