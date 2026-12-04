export interface PartnerItem {
  id: string;
  name: string;
  role: { de: string; en: string };
  href: string;
  logo: string;
  logoClassName?: string;
}

export const partners: PartnerItem[] = [
  {
    id: "gizeh",
    name: "GIZEH",
    role: { de: "Sponsor & Partner", en: "Sponsor & Partner" },
    href: "https://www.gizeh-online.com/",
    logo: "/partners/gizeh.svg",
    logoClassName: "max-h-11",
  },
  {
    id: "jelly-joker",
    name: "Jelly Joker",
    role: { de: "Sponsor & Partner · Kassel", en: "Sponsor & Partner · Kassel" },
    href: "https://www.jelly-joker.de/",
    logo: "/partners/jelly-joker.png",
    logoClassName: "max-h-10 invert brightness-95",
  },
  {
    id: "living-soil-crew",
    name: "Living Soil Crew",
    role: { de: "Event-Partner", en: "Event Partner" },
    href: "https://www.instagram.com/livingsoilcrew/",
    logo: "/partners/living-soil-crew.webp",
    logoClassName: "max-h-16",
  },
  {
    id: "kassel-united",
    name: "Kassel United",
    role: { de: "Community-Partner", en: "Community Partner" },
    href: "https://www.kassel-united.de/",
    logo: "/partners/kassel-united.webp",
    logoClassName: "max-h-16 mix-blend-lighten",
  },
  {
    id: "dhv-kassel",
    name: "DHV Ortsgruppe Kassel",
    role: { de: "Community-Partner", en: "Community Partner" },
    href: "https://www.dhvkassel.de/",
    logo: "/partners/dhv-kassel.png",
    logoClassName: "max-h-11 brightness-125",
  },
  {
    id: "terpwrap",
    name: "TerpWrap",
    role: { de: "Sponsor & Gewinnspiel-Partner", en: "Sponsor & Giveaway Partner" },
    href: "https://www.instagram.com/terpwrap/",
    logo: "/partners/terpwrap.png",
    logoClassName: "max-h-12",
  },
  {
    id: "naser-solutions",
    name: "Naser Solutions",
    role: { de: "Web & Digital-Partner", en: "Web & Digital Partner" },
    href: "https://www.naser-solutions.de/",
    logo: "/partners/naser-solutions.png",
    logoClassName: "max-h-14 mix-blend-lighten",
  },
];
