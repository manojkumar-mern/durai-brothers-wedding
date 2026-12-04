import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Hero() {
  const { hero } = siteConfig;

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative bg-canvas pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Editorial Typography Composition */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-8">
            <div className="animate-editorial-up flex items-center gap-3">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              <p className="text-[10px] font-medium tracking-[0.28em] text-accent-dark uppercase sm:text-[11px]">
                {hero.eyebrow}
              </p>
            </div>

            <h1
              id="hero-heading"
              className="animate-editorial-up animation-delay-100 mt-5 font-serif text-[2.65rem] leading-[1.06] font-normal tracking-[-0.02em] text-ink sm:mt-6 sm:text-[3.75rem] lg:text-[4.65rem] xl:text-[5.25rem]"
            >
              {hero.headlinePrefix}{" "}
              <em className="font-normal text-accent italic">
                {hero.headlineEmphasis}
              </em>
            </h1>
          </div>

          <div className="animate-editorial-up animation-delay-200 lg:col-span-4 lg:pb-2">
            <p className="max-w-md text-sm leading-[1.75] font-light text-ink-secondary sm:text-[15px]">
              {hero.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-6">
              <Link
                href={hero.primaryCtaHref}
                className="group inline-flex items-center gap-2 border-b border-accent pb-1 text-[11px] font-medium tracking-[0.22em] text-ink uppercase transition-colors duration-300 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <span>{hero.primaryCtaLabel}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>

              <span className="text-[11px] tracking-[0.18em] text-ink-muted uppercase">
                {hero.locationTag}
              </span>
            </div>
          </div>
        </div>

        {/* Hero Photograph Showcase */}
        <figure className="animate-editorial-image animation-delay-300 mt-10 sm:mt-14 lg:mt-16">
          <div className="group relative aspect-[4/5] w-full overflow-hidden bg-surface sm:aspect-[16/10] lg:aspect-[16/9] lg:max-h-[78vh]">
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              priority
              sizes="(max-width: 640px) 100vw, (max-width: 1440px) 92vw, 1344px"
              className="object-cover object-center transition-transform duration-[1400ms] ease-out group-hover:scale-[1.015]"
            />
          </div>

          <figcaption className="mt-4 flex flex-col gap-2 border-t border-hairline pt-3.5 text-[11px] tracking-[0.18em] text-ink-muted uppercase sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-medium text-accent">
                {hero.image.captionIndex}
              </span>
              <span className="text-hairline" aria-hidden="true">
                /
              </span>
              <span className="text-ink-secondary">
                {hero.image.captionTitle}
              </span>
              <span className="hidden text-hairline sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="hidden sm:inline">{hero.image.captionLocation}</span>
            </div>

            <div className="flex items-center gap-2 text-ink-muted">
              <span>Scroll to discover</span>
              <ArrowDown
                className="h-3.5 w-3.5 text-accent transition-transform duration-500 hover:translate-y-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
