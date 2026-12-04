import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export function ServicesSplit() {
  const { services } = siteConfig;

  return (
    <section
      id="craft"
      aria-labelledby="services-heading"
      className="border-t border-hairline bg-canvas py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 sm:mb-16">
          <p className="text-[11px] font-medium tracking-[0.26em] text-accent uppercase">
            {services.eyebrow}
          </p>
          <h2
            id="services-heading"
            className="mt-3 font-serif text-3xl leading-[1.12] font-normal tracking-[-0.015em] text-ink sm:text-4xl lg:text-[2.75rem]"
          >
            {services.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-10">
          {services.items.map((service) => (
            <Link
              key={service.index}
              href={service.href}
              className="group flex flex-col justify-between border border-hairline bg-canvas p-8 transition-colors duration-300 hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:p-10 lg:p-12"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium tracking-[0.24em] text-accent uppercase">
                    {service.index} · {service.medium}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-ink-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-6 font-serif text-2xl font-normal tracking-tight text-ink transition-colors duration-300 group-hover:text-accent sm:text-3xl lg:text-[2.15rem]">
                  {service.title}
                </h3>

                <p className="mt-4 max-w-lg text-sm leading-[1.8] font-light text-ink-secondary sm:text-[15px]">
                  {service.description}
                </p>
              </div>

              <div className="mt-10 border-t border-hairline pt-5">
                <p className="text-[11px] tracking-[0.18em] text-ink-muted uppercase">
                  {service.deliverables}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
