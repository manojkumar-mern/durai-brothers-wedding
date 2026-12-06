"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { HeroContent } from "@/types";
import { siteConfig } from "@/config/site";

interface HeroProps {
  hero?: HeroContent;
}

export function Hero({ hero = siteConfig.hero }: HeroProps) {
  const frames = hero.frames;

  const [slideIndex, setSlideIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [cursorVisible, setCursorVisible] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const frameContainerRef = useRef<HTMLAnchorElement | null>(null);
  const cursorPillRef = useRef<HTMLSpanElement | null>(null);

  const slides = [...frames, frames[0]];
  const activeIndex = slideIndex % frames.length;
  const activeFrame = frames[activeIndex] ?? frames[0];
  const progressPercent = ((activeIndex + 1) / frames.length) * 100;

  // Automatic smooth 5-second horizontal scroll through the 3 hero frames
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !isTransitioning) return;

    if (slideIndex >= frames.length) {
      const safetyTimer = window.setTimeout(() => {
        setIsTransitioning(false);
        setSlideIndex(0);
      }, 1100);
      return () => window.clearTimeout(safetyTimer);
    }

    const advanceTimer = window.setTimeout(() => {
      setSlideIndex((prev) => prev + 1);
    }, 5000);

    return () => window.clearTimeout(advanceTimer);
  }, [slideIndex, isTransitioning, frames.length]);

  useEffect(() => {
    if (isTransitioning) return;
    let raf1 = 0;
    let raf2 = 0;
    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setIsTransitioning(true);
      });
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [isTransitioning]);

  const handleTrackTransitionEnd = (
    event: React.TransitionEvent<HTMLDivElement>
  ) => {
    if (event.target !== event.currentTarget) return;
    if (slideIndex >= frames.length) {
      setIsTransitioning(false);
      setSlideIndex(0);
    }
  };

  const handleSelectFrame = (index: number) => {
    setIsTransitioning(true);
    setSlideIndex(index);
  };

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      sectionEl.style.setProperty("--hero-scale", "1");
      sectionEl.style.setProperty("--hero-headline-y", "0px");
      sectionEl.style.setProperty("--hero-headline-opacity", "1");
      return;
    }

    let rafId = 0;

    const updateScrollVars = () => {
      const scrollY = window.scrollY;
      const progress = Math.min(Math.max(scrollY / 360, 0), 1);

      const scale = 0.985 + progress * 0.015;
      const headlineY = -(progress * 26);
      const headlineOpacity = 1 - progress * 0.45;

      sectionEl.style.setProperty("--hero-scale", scale.toFixed(4));
      sectionEl.style.setProperty(
        "--hero-headline-y",
        `${headlineY.toFixed(2)}px`
      );
      sectionEl.style.setProperty(
        "--hero-headline-opacity",
        headlineOpacity.toFixed(3)
      );
      rafId = 0;
    };

    const handleScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateScrollVars);
      }
    };

    updateScrollVars();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const handleMouseMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const container = frameContainerRef.current;
    const pill = cursorPillRef.current;
    if (!container || !pill) return;

    const rect = container.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    pill.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      style={
        {
          "--hero-scale": "0.985",
          "--hero-headline-y": "0px",
          "--hero-headline-opacity": "1",
        } as React.CSSProperties
      }
      className="relative bg-canvas pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-30 lg:pb-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Editorial Typography Composition — Clear Above the Fold */}
        <div
          style={{
            transform: "translate3d(0, var(--hero-headline-y), 0)",
            opacity: "var(--hero-headline-opacity)",
          }}
          className="grid grid-cols-1 gap-7 will-change-transform lg:grid-cols-12 lg:items-end lg:gap-12"
        >
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3">
              <span
                className="animate-line-draw h-px w-8 bg-accent"
                aria-hidden="true"
              />
              <p className="animate-editorial-up text-[10px] font-medium tracking-[0.28em] text-accent uppercase sm:text-[11px]">
                {hero.eyebrow}
              </p>
            </div>

            <h1
              id="hero-heading"
              className="mt-4 font-serif text-[2.6rem] leading-[1.05] font-normal tracking-[-0.02em] text-ink sm:mt-5 sm:text-[3.65rem] lg:text-[4.5rem] xl:text-[5rem]"
            >
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="animate-mask-reveal animation-delay-100 block">
                  {hero.headlinePrefix}
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <span className="animate-mask-reveal animation-delay-200 block">
                  <em className="font-normal text-accent italic">
                    {hero.headlineEmphasis}
                  </em>
                </span>
              </span>
            </h1>
          </div>

          <div className="animate-editorial-up animation-delay-200 lg:col-span-4 lg:pb-2">
            <p className="max-w-md text-sm leading-[1.75] font-light text-ink-secondary sm:text-[15px]">
              {hero.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-6">
              <Link
                href={hero.primaryCtaHref}
                className="group relative inline-flex items-center gap-2 pb-1.5 text-[11px] font-medium tracking-[0.22em] text-ink uppercase transition-colors duration-300 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <span>{hero.primaryCtaLabel}</span>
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

              <span className="text-[11px] tracking-[0.18em] text-ink-muted uppercase">
                {hero.locationTag}
              </span>
            </div>
          </div>
        </div>

        {/* Hero Photograph Showcase */}
        <figure className="animate-editorial-image animation-delay-300 mt-8 sm:mt-11 lg:mt-12">
          <div
            style={{
              transform: "scale(var(--hero-scale))",
            }}
            className="origin-center will-change-transform transition-transform duration-150 ease-out"
          >
            <Link
              ref={frameContainerRef}
              href={activeFrame.href}
              aria-label={`View story: ${activeFrame.captionTitle}`}
              onMouseEnter={() => setCursorVisible(true)}
              onMouseLeave={() => setCursorVisible(false)}
              onMouseMove={handleMouseMove}
              className="group relative block aspect-[4/5] w-full overflow-hidden bg-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:aspect-[16/10] lg:aspect-[16/9] lg:max-h-[70vh] lg:cursor-none"
            >
              <div
                onTransitionEnd={handleTrackTransitionEnd}
                style={{
                  transform: `translate3d(-${slideIndex * 100}%, 0, 0)`,
                }}
                className={`flex h-full w-full ${
                  isTransitioning
                    ? "transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    : "transition-none"
                }`}
              >
                {slides.map((frame, index) => (
                  <div
                    key={`${frame.src}-${index}`}
                    aria-hidden={index === frames.length}
                    className="relative h-full w-full shrink-0 overflow-hidden"
                  >
                    <Image
                      src={frame.src}
                      alt={frame.alt}
                      fill
                      priority={index === 0}
                      loading="eager"
                      sizes="(max-width: 640px) 100vw, (max-width: 1440px) 92vw, 1344px"
                      className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.015]"
                    />
                  </div>
                ))}
              </div>

              {/* Desktop Muted-Bronze Viewfinder Cursor Pill */}
              <span
                ref={cursorPillRef}
                aria-hidden="true"
                className={`pointer-events-none absolute top-0 left-0 z-20 hidden items-center gap-2 rounded-full bg-accent px-4 py-2 text-[10px] font-medium tracking-[0.24em] whitespace-nowrap text-canvas uppercase transition-opacity duration-200 lg:inline-flex ${
                  cursorVisible ? "opacity-100" : "opacity-0"
                }`}
              >
                <span>View Story</span>
                <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
              </span>
            </Link>
          </div>

          {/* Caption Bar & 3-Frame Switcher */}
          <figcaption className="mt-4">
            {/* Thin Bronze Progress Indicator */}
            <div
              className="relative h-px w-full overflow-hidden bg-hairline"
              aria-hidden="true"
            >
              <div
                className="h-full bg-accent transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="mt-3.5 flex flex-col gap-3 text-[11px] tracking-[0.18em] text-ink-muted uppercase sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-medium text-accent">
                  {activeFrame.captionIndex}
                </span>
                <span className="text-hairline" aria-hidden="true">
                  /
                </span>
                <span className="text-ink-secondary">
                  {activeFrame.captionTitle}
                </span>
                <span
                  className="hidden text-hairline sm:inline"
                  aria-hidden="true"
                >
                  ·
                </span>
                <span className="hidden sm:inline">
                  {activeFrame.captionLocation}
                </span>
              </div>

              <div className="flex items-center justify-between gap-6 sm:justify-end">
                {/* 3-Frame Switcher */}
                <div
                  role="group"
                  aria-label="Select editorial hero photograph"
                  className="flex items-center gap-1"
                >
                  {frames.map((frame, index) => {
                    const isCurrent = index === activeIndex;
                    return (
                      <button
                        key={frame.captionIndex}
                        type="button"
                        onClick={() => handleSelectFrame(index)}
                        aria-pressed={isCurrent}
                        aria-label={`Show frame ${frame.captionIndex}: ${frame.captionTitle}`}
                        className={`relative px-2 py-1 text-[11px] tracking-[0.2em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                          isCurrent
                            ? "font-medium text-accent"
                            : "text-ink-muted hover:text-ink"
                        }`}
                      >
                        {frame.captionIndex}
                        <span
                          aria-hidden="true"
                          className={`absolute right-2 bottom-0 left-2 h-px origin-left bg-accent transition-transform duration-300 ${
                            isCurrent ? "scale-x-100" : "scale-x-0"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                <a
                  href="#philosophy"
                  className="group inline-flex items-center gap-2 text-ink-muted transition-colors duration-300 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  <span>Scroll to discover</span>
                  <ArrowDown
                    className="h-3.5 w-3.5 text-accent transition-transform duration-300 group-hover:translate-y-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
