import { defineQuery } from "next-sanity";
import { siteConfig } from "@/config/site";
import type {
  FeaturedStory,
  HeroContent,
  HeroFrame,
  InquiryBandContent,
  StudioIntroContent,
} from "@/types";
import { client } from "./client";
import { urlFor } from "./image";

const HOME_DATA_QUERY = defineQuery(`{
  "settings": *[_type == "siteSettings"][0]{
    studioName,
    studioSublabel,
    locations,
    heroEyebrow,
    heroHeadlinePrefix,
    heroHeadlineEmphasis,
    heroDescription,
    heroLocationTag,
    heroFrames[]{
      image,
      alt,
      captionTitle,
      captionLocation
    },
    introHeading,
    introBody,
    introSecondaryBody,
    inquiryHeading,
    inquiryDescription,
    inquiryAvailabilityNote
  },
  "stories": *[_type == "weddingStory" && featured == true] | order(order asc, _createdAt desc)[0...4]{
    couple,
    "slug": slug.current,
    city,
    coverImage
  }
}`);

interface SanityHeroFrame {
  image?: { asset?: { _ref?: string } };
  alt?: string;
  captionTitle?: string;
  captionLocation?: string;
}

interface SanitySiteSettings {
  studioName?: string;
  studioSublabel?: string;
  locations?: string;
  heroEyebrow?: string;
  heroHeadlinePrefix?: string;
  heroHeadlineEmphasis?: string;
  heroDescription?: string;
  heroLocationTag?: string;
  heroFrames?: SanityHeroFrame[];
  introHeading?: string;
  introBody?: string;
  introSecondaryBody?: string;
  inquiryHeading?: string;
  inquiryDescription?: string;
  inquiryAvailabilityNote?: string;
}

interface SanityWeddingStory {
  couple?: string;
  slug?: string;
  city?: string;
  coverImage?: {
    asset?: { _ref?: string };
    alt?: string;
  };
}

export interface HomePageData {
  studioName: string;
  studioSublabel: string;
  locations: string;
  hero: HeroContent;
  studioIntro: StudioIntroContent;
  selectedStories: FeaturedStory[];
  inquiryBand: InquiryBandContent;
}

export async function getHomePageData(): Promise<HomePageData> {
  const fallback: HomePageData = {
    studioName: siteConfig.studioName,
    studioSublabel: siteConfig.studioSublabel,
    locations: siteConfig.locations,
    hero: siteConfig.hero,
    studioIntro: siteConfig.studioIntro,
    selectedStories: siteConfig.selectedStories.items,
    inquiryBand: siteConfig.inquiryBand,
  };

  try {
    const data = await client.fetch<{
      settings: SanitySiteSettings | null;
      stories: SanityWeddingStory[];
    }>(HOME_DATA_QUERY, {}, { next: { revalidate: 60 } });

    const s = data?.settings;

    const sanityFrames: HeroFrame[] =
      s?.heroFrames
        ?.filter((f) => f?.image?.asset?._ref)
        .map((frame, index) => ({
          src: urlFor(frame.image!).width(1920).height(1080).auto("format").url(),
          alt: frame.alt || siteConfig.hero.frames[0].alt,
          captionIndex: String(index + 1).padStart(2, "0"),
          captionTitle: frame.captionTitle || "Featured Editorial",
          captionLocation: frame.captionLocation || s.locations || "Salem",
          href: "/portfolio",
        })) ?? [];

    const sanityStories: FeaturedStory[] =
      data?.stories
        ?.filter((story) => story?.coverImage?.asset?._ref && story?.couple)
        .map((story, index) => ({
          index: String(index + 1).padStart(2, "0"),
          couple: story.couple!,
          city: story.city || "Salem",
          src: urlFor(story.coverImage!)
            .width(1000)
            .height(1250)
            .auto("format")
            .url(),
          alt: story.coverImage?.alt || `${story.couple} wedding portrait`,
          href: "/portfolio",
        })) ?? [];

    const mergedFrames: HeroFrame[] = [
      ...sanityFrames,
      ...fallback.hero.frames.slice(sanityFrames.length),
    ]
      .slice(0, 3)
      .map((frame, index) => ({
        ...frame,
        captionIndex: String(index + 1).padStart(2, "0"),
      }));

    const mergedStories: FeaturedStory[] = [
      ...sanityStories,
      ...fallback.selectedStories.slice(sanityStories.length),
    ]
      .slice(0, 4)
      .map((story, index) => ({
        ...story,
        index: String(index + 1).padStart(2, "0"),
      }));

    return {
      studioName: s?.studioName || fallback.studioName,
      studioSublabel: s?.studioSublabel || fallback.studioSublabel,
      locations: s?.locations || fallback.locations,
      hero: {
        ...fallback.hero,
        eyebrow: s?.heroEyebrow || fallback.hero.eyebrow,
        headlinePrefix: s?.heroHeadlinePrefix || fallback.hero.headlinePrefix,
        headlineEmphasis:
          s?.heroHeadlineEmphasis || fallback.hero.headlineEmphasis,
        description: s?.heroDescription || fallback.hero.description,
        locationTag: s?.heroLocationTag || fallback.hero.locationTag,
        frames: mergedFrames,
      },
      studioIntro: {
        ...fallback.studioIntro,
        heading: s?.introHeading || fallback.studioIntro.heading,
        body: s?.introBody || fallback.studioIntro.body,
        secondaryBody:
          s?.introSecondaryBody || fallback.studioIntro.secondaryBody,
      },
      selectedStories: mergedStories,
      inquiryBand: {
        ...fallback.inquiryBand,
        heading: s?.inquiryHeading || fallback.inquiryBand.heading,
        description: s?.inquiryDescription || fallback.inquiryBand.description,
        availabilityNote:
          s?.inquiryAvailabilityNote || fallback.inquiryBand.availabilityNote,
      },
    };
  } catch {
    return fallback;
  }
}
