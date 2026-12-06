import type { StudioIntroContent } from "@/types";
import { siteConfig } from "@/config/site";

interface StudioIntroProps {
  studioIntro?: StudioIntroContent;
}

export function StudioIntro({
  studioIntro = siteConfig.studioIntro,
}: StudioIntroProps) {

  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="border-t border-hairline bg-canvas py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Eyebrow + Bronze Divider + Editorial Statement */}
          <div className="lg:col-span-5">
            <div className="h-px w-12 bg-accent" aria-hidden="true" />
            <p className="mt-5 text-[11px] font-medium tracking-[0.26em] text-accent uppercase">
              {studioIntro.eyebrow}
            </p>
            <h2
              id="philosophy-heading"
              className="mt-4 font-serif text-3xl leading-[1.14] font-normal tracking-[-0.015em] text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              {studioIntro.heading}
            </h2>
          </div>

          {/* Right Column: Clear Studio Positioning + Pillars */}
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-base leading-[1.8] font-light text-ink-secondary sm:text-[17px]">
              {studioIntro.body}
            </p>
            <p className="mt-5 text-sm leading-[1.8] font-light text-ink-muted sm:text-[15px]">
              {studioIntro.secondaryBody}
            </p>

            <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-hairline pt-8 sm:grid-cols-3">
              {studioIntro.pillars.map((pillar) => (
                <div key={pillar.label}>
                  <dt className="text-[10px] font-medium tracking-[0.24em] text-ink-muted uppercase">
                    {pillar.label}
                  </dt>
                  <dd className="mt-1.5 font-serif text-xl font-normal text-ink">
                    {pillar.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
