import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { InquiryBandContent } from "@/types";
import { siteConfig } from "@/config/site";

interface InquiryBandProps {
  inquiryBand?: InquiryBandContent;
}

export function InquiryBand({
  inquiryBand = siteConfig.inquiryBand,
}: InquiryBandProps) {

  return (
    <section
      id="inquire"
      aria-labelledby="inquire-heading"
      className="border-t border-hairline bg-canvas py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto h-px w-12 bg-accent" aria-hidden="true" />

          <p className="mt-6 text-[11px] font-medium tracking-[0.26em] text-accent uppercase">
            {inquiryBand.eyebrow}
          </p>

          <h2
            id="inquire-heading"
            className="mt-4 font-serif text-4xl leading-[1.08] font-normal tracking-[-0.02em] text-ink sm:text-5xl lg:text-[3.5rem]"
          >
            {inquiryBand.heading}
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-[1.8] font-light text-ink-secondary sm:text-[15px]">
            {inquiryBand.description}
          </p>

          <div className="mt-9 flex justify-center">
            <Link
              href={inquiryBand.ctaHref}
              className="group inline-flex items-center gap-3 border border-ink bg-ink px-8 py-4 text-[11px] font-medium tracking-[0.24em] text-canvas uppercase transition-colors duration-300 hover:border-accent hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <span>{inquiryBand.ctaLabel}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          </div>

          <p className="mt-7 text-[11px] tracking-[0.2em] text-ink-muted uppercase">
            {inquiryBand.availabilityNote}
          </p>
        </div>
      </div>
    </section>
  );
}
