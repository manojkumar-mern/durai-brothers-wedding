"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

interface HeaderProps {
  studioName?: string;
  studioSublabel?: string;
  locations?: string;
}

export function Header({
  studioName = siteConfig.studioName,
  studioSublabel = siteConfig.studioSublabel,
  locations = siteConfig.locations,
}: HeaderProps) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "border-b border-hairline bg-canvas/95 py-4 backdrop-blur-md"
            : "border-b border-transparent bg-canvas/85 py-5 sm:py-6 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Temporary Studio Wordmark */}
          <Link
            href="/"
            className="group inline-flex flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            aria-label={`${studioName} — Home`}
          >
            <span className="font-serif text-xl font-medium tracking-[0.14em] text-ink uppercase transition-colors duration-300 group-hover:text-accent sm:text-[1.35rem]">
              {studioName}
            </span>
            <span className="mt-0.5 flex items-center gap-2 text-[9px] font-medium tracking-[0.3em] text-ink-muted uppercase">
              <span
                className="inline-block h-px w-3 bg-accent transition-all duration-300 group-hover:w-5"
                aria-hidden="true"
              />
              {studioSublabel}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-9 md:flex lg:gap-11"
          >
            {siteConfig.navLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-1 text-[11px] font-medium tracking-[0.22em] uppercase transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:bg-accent after:transition-transform after:duration-300 hover:text-ink hover:after:scale-x-100 focus-visible:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                    isActive
                      ? "text-ink after:scale-x-100"
                      : "text-ink-secondary after:scale-x-0"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Subtle CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link
              href={siteConfig.ctaLink.href}
              className="group hidden items-center gap-2.5 border border-hairline px-5 py-2.5 text-[11px] font-medium tracking-[0.22em] text-ink uppercase transition-all duration-300 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:inline-flex"
            >
              <span
                className="h-1.5 w-1.5 rounded-full bg-accent transition-transform duration-300 group-hover:scale-125"
                aria-hidden="true"
              />
              {siteConfig.ctaLink.label}
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center text-ink transition-colors duration-200 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        aria-hidden={!mobileMenuOpen}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-canvas px-6 pt-28 pb-10 transition-all duration-500 md:hidden ${
          mobileMenuOpen
            ? "pointer-events-auto visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-6">
          {siteConfig.navLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                tabIndex={mobileMenuOpen ? 0 : -1}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className="group flex items-baseline justify-between border-b border-hairline pb-4"
              >
                <span className="flex items-baseline gap-4">
                  <span className="text-[11px] font-medium tracking-[0.2em] text-accent">
                    {item.index}
                  </span>
                  <span
                    className={`font-serif text-3xl font-normal tracking-tight transition-colors duration-300 group-hover:text-accent ${
                      isActive ? "text-accent" : "text-ink"
                    }`}
                  >
                    {item.label}
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-ink-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
            );
          })}

          <Link
            href={siteConfig.ctaLink.href}
            tabIndex={mobileMenuOpen ? 0 : -1}
            onClick={() => setMobileMenuOpen(false)}
            className="mt-4 inline-flex items-center justify-between border border-hairline px-5 py-4 text-xs font-medium tracking-[0.24em] text-ink uppercase transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            <span>{siteConfig.ctaLink.label}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          </Link>
        </nav>

        <div className="border-t border-hairline pt-6">
          <p className="text-[11px] tracking-[0.22em] text-ink-muted uppercase">
            {locations}
          </p>
        </div>
      </div>
    </>
  );
}
