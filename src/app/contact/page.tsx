import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Contact — ${siteConfig.studioName}`,
  description:
    "Inquire about 2026–2027 wedding photography and cinema commissions with Durai Brothers.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-canvas">
      <Header />

      <main
        id="main-content"
        className="pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Editorial Studio Context */}
            <aside className="lg:col-span-4">
              <div className="h-px w-12 bg-accent" aria-hidden="true" />
              <p className="mt-5 text-[11px] font-medium tracking-[0.26em] text-accent uppercase">
                2026 — 2027 Commissions
              </p>
              <h1 className="mt-4 font-serif text-4xl leading-[1.08] font-normal tracking-[-0.02em] text-ink sm:text-5xl">
                Begin a{" "}
                <em className="font-normal text-accent italic">
                  conversation.
                </em>
              </h1>
              <p className="mt-5 max-w-sm text-sm leading-[1.8] font-light text-ink-secondary sm:text-[15px]">
                Every celebration has its own cadence. Tell us about your dates,
                setting, and what matters most to you—we reply personally to
                every enquiry.
              </p>

              <dl className="mt-10 space-y-6 border-t border-hairline pt-8">
                <div>
                  <dt className="text-[10px] font-medium tracking-[0.24em] text-ink-muted uppercase">
                    Studio Locations
                  </dt>
                  <dd className="mt-1.5 font-serif text-xl text-ink">
                    {siteConfig.locations}
                  </dd>
                </div>

                <div>
                  <dt className="text-[10px] font-medium tracking-[0.24em] text-ink-muted uppercase">
                    Response Window
                  </dt>
                  <dd className="mt-1.5 text-sm font-light text-ink-secondary">
                    Within 24 hours · Private consultations by appointment
                  </dd>
                </div>
              </dl>
            </aside>

            {/* Right Interactive Enquiry Form */}
            <section
              id="inquire"
              aria-label="Wedding enquiry form"
              className="scroll-mt-28 sm:scroll-mt-32 lg:col-span-8 lg:scroll-mt-36"
            >
              <EnquiryForm />
            </section>
          </div>
        </div>
      </main>

      <footer className="border-t border-hairline bg-canvas py-8">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-5 text-[11px] tracking-[0.2em] text-ink-muted uppercase sm:flex-row sm:px-8 lg:px-12">
          <p>
            © {new Date().getFullYear()} {siteConfig.studioName} ·{" "}
            {siteConfig.studioSublabel}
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
