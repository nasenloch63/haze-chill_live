export type PartnerLogoVariant =
  | "gizeh"
  | "light-badge"
  | "living-soil"
  | "kassel-united"
  | "dhv"
  | "terpwrap"
  | "naser";

export interface PartnerItem {
  id: string;
  name: string;
  role: { de: string; en: string };
  href: string;
  logo: string;
  variant: PartnerLogoVariant;
}

export const partners: PartnerItem[] = [
  {
    id: "gizeh",
    name: "GIZEH",
    role: { de: "Sponsor & Partner", en: "Sponsor & Partner" },
    href: "https://www.gizeh-online.com/",
    logo: "/partners/gizeh.svg",
    variant: "gizeh",
  },
  {
    id: "jelly-joker",
    name: "Jelly Joker",
    role: { de: "Sponsor & Partner · Kassel", en: "Sponsor & Partner · Kassel" },
    href: "https://www.jelly-joker.de/",
    logo: "/partners/jelly-joker.png",
    variant: "light-badge",
  },
  {
    id: "living-soil-crew",
    name: "Living Soil Crew",
    role: { de: "Event-Partner", en: "Event Partner" },
    href: "https://www.instagram.com/livingsoilcrew/",
    logo: "/partners/living-soil-crew.webp",
    variant: "living-soil",
  },
  {
    id: "kassel-united",
    name: "Kassel United",
    role: { de: "Community-Partner", en: "Community Partner" },
    href: "https://www.kassel-united.de/",
    logo: "/partners/kassel-united.webp",
    variant: "kassel-united",
  },
  {
    id: "dhv-kassel",
    name: "DHV Ortsgruppe Kassel",
    role: { de: "Community-Partner", en: "Community Partner" },
    href: "https://www.dhvkassel.de/",
    logo: "/partners/dhv-kassel.png",
    variant: "dhv",
  },
  {
    id: "terpwrap",
    name: "TerpWrap",
    role: { de: "Sponsor & Gewinnspiel-Partner", en: "Sponsor & Giveaway Partner" },
    href: "https://www.instagram.com/terpwrap/",
    logo: "/partners/terpwrap.png",
    variant: "terpwrap",
  },
  {
    id: "naser-solutions",
    name: "Naser Solutions",
    role: { de: "Web & Digital-Partner", en: "Web & Digital Partner" },
    href: "https://www.naser-solutions.de/",
    logo: "/partners/naser-solutions.png",
    variant: "naser",
  },
];
