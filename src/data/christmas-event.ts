import type { Locale } from "@/i18n/messages";

export const DHV_KASSEL_HOME_URL = "https://www.dhvkassel.de/";
export const DHV_KASSEL_CHRISTMAS_URL =
  "https://www.dhvkassel.de/veranstaltungen/christmas-event-living-soil-crew-4-dezember-2026/";

export interface ChristmasPhoto {
  src: string;
  alt: Record<Locale, string>;
  width: number;
  height: number;
}

export interface ChristmasVideo {
  src: string;
  poster: string;
  label: Record<Locale, string>;
}

export const christmasEventPhotos: ChristmasPhoto[] = [
  {
    src: "/events/christmas-2026-12-04/community-applaus.webp",
    alt: {
      de: "Festlich geschmückte Lounge im Haze & Chill Café mit Banner der Living Soil Crew, klatschenden Gästen und Handschlag bei der Übergabe",
      en: "Festively decorated Haze & Chill Café lounge with Living Soil Crew banner, applauding guests and a celebratory handshake",
    },
    width: 1200,
    height: 1600,
  },
  {
    src: "/events/christmas-2026-12-04/lounge-banner.webp",
    alt: {
      de: "Blick durch die weihnachtlich dekorierte Lounge im Haze & Chill Café auf das Banner der Living Soil Crew und besetzte Tische",
      en: "View across the Christmas-decorated Haze & Chill Café lounge towards the Living Soil Crew banner and full tables",
    },
    width: 1200,
    height: 1600,
  },
  {
    src: "/events/christmas-2026-12-04/haze-chill-runde.webp",
    alt: {
      de: "Gäste in gemütlicher Runde auf den Haze & Chill Café Hockern vor dem farbenfrohen Wandgemälde",
      en: "Guests sitting together on Haze & Chill Café stools in front of the colourful graffiti mural",
    },
    width: 1200,
    height: 1600,
  },
  {
    src: "/events/christmas-2026-12-04/glueckwunsch.webp",
    alt: {
      de: "Persönlicher Handschlag und Übergabe einer Geschenktüte vor der bemalten Wand im Haze & Chill Café",
      en: "Personal handshake and gift bag handover in front of the mural at Haze & Chill Café",
    },
    width: 1200,
    height: 1600,
  },
  {
    src: "/events/christmas-2026-12-04/geschenktuete.webp",
    alt: {
      de: "Übergabe einer roten Weihnachtsgeschenktüte in der gut besuchten Lounge mit Living Soil Crew Banner im Hintergrund",
      en: "Handing over a red Christmas gift bag in the busy lounge with the Living Soil Crew banner behind",
    },
    width: 1200,
    height: 1600,
  },
  {
    src: "/events/christmas-2026-12-04/weihnachtsgeschenk.webp",
    alt: {
      de: "Strahlender Gast hält ein in Merry-Christmas-Papier verpacktes Geschenk hoch, während neben ihm geklatscht wird",
      en: "Smiling guest holding up a Christmas-wrapped gift while guests applaud beside them",
    },
    width: 1200,
    height: 1600,
  },
];

export const christmasEventVideos: ChristmasVideo[] = [
  {
    src: "/events/christmas-2026-12-04/lounge.mp4",
    poster: "/events/christmas-2026-12-04/video-lounge.webp",
    label: {
      de: "Atmosphäre in der festlich geschmückten Lounge",
      en: "Atmosphere in the Christmas-decorated lounge",
    },
  },
  {
    src: "/events/christmas-2026-12-04/presse.mp4",
    poster: "/events/christmas-2026-12-04/video-presse.webp",
    label: {
      de: "Die hydraulische Rosin-Presse im Live-Einsatz",
      en: "The hydraulic rosin press in live action",
    },
  },
  {
    src: "/events/christmas-2026-12-04/ergebnis.mp4",
    poster: "/events/christmas-2026-12-04/video-ergebnis.webp",
    label: {
      de: "Blick zwischen die Heizplatten beim Öffnen der Presse",
      en: "View between the heated plates as the press opens",
    },
  },
];

export const christmasEventCopy = {
  de: {
    title: "Living Soil Crew Christmas Event",
    subtitle: "Kasseler Canna-Cup · Christmas Edition",
    date: "Freitag, 4. Dezember 2026 · ab 19:00 Uhr",
    recapLead:
      "Weihnachtsgirlanden, volles Haus im Haze & Chill Café, Live-Rosin-Presse im Einsatz und Bescherung mitten in der Community: Unser Christmas Event gemeinsam mit der Living Soil Crew und der DHV-Ortsgruppe Kassel war ein starker Jahresausklang.",
    recapDetail:
      "Von entspannten Gesprächen vor den Wandbildern über den Live-Einblick an der hydraulischen Rosin-Presse bis zu Geschenktüten, Glückwünschen und Applaus – alle Fotos und Videoeindrücke vom 4. Dezember findest du hier und im Rückblick bei DHV Kassel.",
    highlights: [
      {
        label: "Festliche Lounge",
        text: "Weihnachtsdeko, farbiges Licht, volles Haus ab 19 Uhr und das Living-Soil-Crew-Banner mitten im Café.",
      },
      {
        label: "Live-Rosin-Presse",
        text: "Hydraulische Presse direkt vor Ort im Einsatz – vom Druckaufbau bis zum Öffnen der Heizplatten.",
      },
      {
        label: "Bescherung & Community",
        text: "Geschenktüten, weihnachtlich verpackte Präsente, Handschläge und Applaus in entspannter Runde.",
      },
    ],
    photosHeading: "Fotos vom Christmas Event",
    videosHeading: "Videos vom Abend",
    flyerHeading: "Offizieller Event-Flyer",
    dhvCta: "Hier gucken auf DHV Kassel",
    galleryCta: "Alle Fotos & Videos ansehen",
    mediaCredit: "Event-Medien in Kooperation mit DHV Kassel & Living Soil Crew.",
    openFull: "Foto vergrößert öffnen",
    closeLabel: "Ansicht schließen",
    prevLabel: "Vorheriges Foto",
    nextLabel: "Nächstes Foto",
    originalLabel: "Originalbild öffnen",
    videoFallback: "Video öffnen",
  },
  en: {
    title: "Living Soil Crew Christmas Event",
    subtitle: "Kassel Canna Cup · Christmas Edition",
    date: "Friday, 4 December 2026 · from 7:00 pm",
    recapLead:
      "Christmas garlands, a full house at Haze & Chill Café, live rosin press demos and holiday gifts right in the middle of the community: our Christmas Event with the Living Soil Crew and DHV Kassel was a memorable year-end gathering.",
    recapDetail:
      "From relaxed conversations in front of the murals and live action on the hydraulic rosin press to gift bags, handshakes and applause — explore all photos and video clips from 4 December here and in the DHV Kassel recap.",
    highlights: [
      {
        label: "Festive Lounge",
        text: "Holiday decor, neon lights, a packed room from 7 pm and the Living Soil Crew banner inside the café.",
      },
      {
        label: "Live Rosin Press",
        text: "Hydraulic press running live on site — captured from pressure build-up to opening the heated plates.",
      },
      {
        label: "Gifts & Community",
        text: "Gift bags, Christmas-wrapped presents, handshakes and applause in a relaxed atmosphere.",
      },
    ],
    photosHeading: "Christmas Event Photos",
    videosHeading: "Videos from the Night",
    flyerHeading: "Official Event Flyer",
    dhvCta: "View on DHV Kassel",
    galleryCta: "View all photos & videos",
    mediaCredit: "Event media in collaboration with DHV Kassel & Living Soil Crew.",
    openFull: "Open photo fullscreen",
    closeLabel: "Close viewer",
    prevLabel: "Previous photo",
    nextLabel: "Next photo",
    originalLabel: "Open original image",
    videoFallback: "Open video",
  },
} as const;
