import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { StudioIntro } from "@/components/sections/StudioIntro";
import { SelectedStories } from "@/components/sections/SelectedStories";
import { ServicesSplit } from "@/components/sections/ServicesSplit";
import { InquiryBand } from "@/components/sections/InquiryBand";
import { siteConfig } from "@/config/site";
import { getHomePageData } from "@/sanity/lib/queries";

export default async function HomePage() {
  const data = await getHomePageData();

  return (
    <div className="min-h-screen bg-canvas">
      <Header
        studioName={data.studioName}
        studioSublabel={data.studioSublabel}
        locations={data.locations}
      />
      <main id="main-content">
        <Hero hero={data.hero} />
        <StudioIntro studioIntro={data.studioIntro} />
        <SelectedStories stories={data.selectedStories} />
        <ServicesSplit />
        <InquiryBand inquiryBand={data.inquiryBand} />
      </main>

      <footer className="border-t border-hairline bg-canvas py-8">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-5 text-[11px] tracking-[0.2em] text-ink-muted uppercase sm:flex-row sm:px-8 lg:px-12">
          <p>
            © {new Date().getFullYear()} {data.studioName} ·{" "}
            {data.studioSublabel}
          </p>

          <nav aria-label="Footer navigation" className="flex items-center gap-6">
            {siteConfig.navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="transition-colors duration-300 hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}
