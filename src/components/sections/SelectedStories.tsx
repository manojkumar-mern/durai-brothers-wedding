import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { FeaturedStory } from "@/types";
import { siteConfig } from "@/config/site";

interface SelectedStoriesProps {
  stories?: FeaturedStory[];
}

export function SelectedStories({
  stories = siteConfig.selectedStories.items,
}: SelectedStoriesProps) {
  const { selectedStories } = siteConfig;

  return (
    <section
      id="stories"
      aria-labelledby="stories-heading"
      className="border-t border-hairline bg-canvas py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-6 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-medium tracking-[0.26em] text-accent uppercase">
              {selectedStories.eyebrow}
            </p>
            <h2
              id="stories-heading"
              className="mt-3 font-serif text-3xl leading-[1.12] font-normal tracking-[-0.015em] text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              {selectedStories.heading}
            </h2>
          </div>

          <Link
            href={selectedStories.ctaHref}
            className="group relative inline-flex w-fit items-center gap-2 pb-1.5 text-[11px] font-medium tracking-[0.22em] text-ink uppercase transition-colors duration-300 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <span>{selectedStories.ctaLabel}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span
              className="absolute right-0 bottom-0 left-0 h-px bg-hairline"
              aria-hidden="true"
            />
            <span
              className="absolute right-0 bottom-0 left-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* 4:5 Portrait Grid */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
          {stories.map((story) => (
            <article key={story.index}>
              <Link
                href={story.href}
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface">
                  <Image
                    src={story.src}
                    alt={story.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-hairline pb-3">
                  <h3 className="font-serif text-xl font-normal tracking-tight text-ink transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent sm:text-[1.35rem]">
                    {story.couple}
                  </h3>
                  <span className="text-[11px] font-medium tracking-[0.2em] text-accent">
                    {story.index}
                  </span>
                </div>

                <p className="mt-2.5 text-[11px] tracking-[0.2em] text-ink-muted uppercase">
                  {story.city}
                </p>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
