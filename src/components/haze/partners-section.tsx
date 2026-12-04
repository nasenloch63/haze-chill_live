"use client";

import { ArrowUpRight } from "lucide-react";
import { partners, type PartnerItem } from "@/data/partners";
import { useLanguage } from "@/i18n/language-provider";
import { cn } from "@/lib/utils";

const sectionCopy = {
  de: {
    eyebrow: "Partner & Sponsoren",
    title: "Stark vernetzt in Kassel & der Community",
    subtitle:
      "Gemeinsam mit starken Marken, lokalen Partnern und der Community machen wir Events, Aktionen und das Haze & Chill Erlebnis möglich.",
  },
  en: {
    eyebrow: "Partners & Sponsors",
    title: "Connected in Kassel & across the community",
    subtitle:
      "Together with strong brands, local partners and the community, we bring events, specials and the Haze & Chill experience to life.",
  },
} as const;

function PartnerLogo({ partner }: { partner: PartnerItem }) {
  if (partner.variant === "light-badge") {
    return (
      <div className="inline-flex max-w-[92%] items-center justify-center rounded-xl bg-white px-4 py-2.5 shadow-[0_6px_22px_rgba(0,0,0,0.35)] ring-1 ring-white/25 transition-transform duration-300 group-hover:scale-105">
        <img
          src={partner.logo}
          alt={`${partner.name} Logo`}
          loading="lazy"
          decoding="async"
          className="h-9 w-auto max-w-full object-contain"
        />
      </div>
    );
  }

  const imageClasses: Record<Exclude<PartnerItem["variant"], "light-badge">, string> = {
    gizeh: "max-h-12 w-auto max-w-[82%] object-contain opacity-95 transition-transform duration-300 group-hover:scale-105 group-hover:opacity-100",
    "living-soil": "h-28 w-28 object-contain opacity-95 transition-transform duration-300 group-hover:scale-105 group-hover:opacity-100",
    "kassel-united": "h-[84px] w-[84px] object-contain mix-blend-screen transition-transform duration-300 group-hover:scale-105",
    dhv: "max-h-14 w-auto max-w-[88%] object-contain brightness-125 opacity-95 transition-transform duration-300 group-hover:scale-105 group-hover:opacity-100",
    terpwrap: "max-h-20 w-auto max-w-[84%] object-contain opacity-95 transition-transform duration-300 group-hover:scale-105 group-hover:opacity-100",
    naser: "h-[92px] w-[92px] object-contain mix-blend-screen transition-transform duration-300 group-hover:scale-105",
  };

  return (
    <img
      src={partner.logo}
      alt={`${partner.name} Logo`}
      loading="lazy"
      decoding="async"
      className={cn(imageClasses[partner.variant])}
    />
  );
}

export function PartnersSection() {
  const { locale, t } = useLanguage();
  const copy = sectionCopy[locale];

  return (
    <section
      id="partner"
      aria-labelledby="partners-heading"
      className="scroll-mt-20 border-t border-white/5 bg-[#090909] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <header className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-300/90">
            {copy.eyebrow}
          </p>
          <h2
            id="partners-heading"
            className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl"
          >
            <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-violet-300 bg-clip-text text-transparent">
              {copy.title}
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-violet-200/65">
            {copy.subtitle}
          </p>
        </header>

        <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {partners.map((partner) => (
            <li key={partner.id}>
              <a
                href={partner.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-full flex-col items-center justify-between gap-4 overflow-hidden rounded-2xl border border-white/10 bg-[#111114] px-5 py-6 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400/45 hover:bg-[#16161b] hover:shadow-[0_14px_40px_-20px_rgba(16,185,129,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
              >
                <ArrowUpRight
                  className="absolute right-3.5 top-3.5 h-4 w-4 text-violet-300/40 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-300"
                  aria-hidden
                />
                <div className="flex h-24 w-full items-center justify-center overflow-hidden px-2">
                  <PartnerLogo partner={partner} />
                </div>
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold text-white">
                    {partner.name}
                  </p>
                  <p className="text-xs text-violet-200/60">
                    {partner.role[locale]}
                  </p>
                </div>
                <span className="sr-only">{t.links.newTab}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
