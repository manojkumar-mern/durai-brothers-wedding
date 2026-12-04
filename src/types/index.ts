export interface NavLink {
  label: string;
  href: string;
  index: string;
}

export interface HeroFrame {
  src: string;
  alt: string;
  captionIndex: string;
  captionTitle: string;
  captionLocation: string;
  href: string;
}

export interface HeroContent {
  eyebrow: string;
  headlinePrefix: string;
  headlineEmphasis: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  locationTag: string;
  frames: HeroFrame[];
}

export interface PhilosophyPillar {
  label: string;
  value: string;
}

export interface StudioIntroContent {
  eyebrow: string;
  heading: string;
  body: string;
  secondaryBody: string;
  pillars: PhilosophyPillar[];
}

export interface FeaturedStory {
  index: string;
  couple: string;
  city: string;
  src: string;
  alt: string;
  href: string;
}

export interface ServiceOffering {
  index: string;
  medium: string;
  title: string;
  description: string;
  deliverables: string;
  href: string;
}

export interface InquiryBandContent {
  eyebrow: string;
  heading: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  availabilityNote: string;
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
  studioIntro: StudioIntroContent;
  selectedStories: {
    eyebrow: string;
    heading: string;
    ctaLabel: string;
    ctaHref: string;
    items: FeaturedStory[];
  };
  services: {
    eyebrow: string;
    heading: string;
    items: ServiceOffering[];
  };
  inquiryBand: InquiryBandContent;
}
