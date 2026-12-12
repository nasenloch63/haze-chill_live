"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Film, MapPin } from "lucide-react";
import { siteLegal } from "@/config/site-legal";
import {
  christmasEventCopy,
  christmasEventPhotos,
  DHV_KASSEL_CHRISTMAS_URL,
} from "@/data/christmas-event";
import { useLanguage } from "@/i18n/language-provider";

const sectionCopy = {
  de: {
    title: "Events im Haze & Chill",
    subtitle: "Unsere monatlichen Community-Abende, Specials & Treffen direkt im Café in Kassel.",
    allEventsCta: "Alle Events & Details",
    livingSoilSchedule: "Jeden ersten Freitag im Monat",
    livingSoilBody:
      "Einmal im Monat veranstalten wir gemeinsam mit der Living Soil Crew den Kasseler Canna-Cup bei uns im Café – hier findest du alle Termine für 2027.",
    livingSoilFlyer: "Kasseler Canna-Cup · Termine 2027",
    livingSoilDate: "Jeden 1. Freitag ab 20 Uhr (Start: 08.01.2027)",
    livingSoilLink: "Termine 2027 auf DHV Kassel",
    dhvTitle: "Offenes Treffen der DHV-Ortsgruppe Kassel",
    dhvSchedule: "Jeden dritten Donnerstag im Monat",
    dhvBody:
      "Wir sind Gastgeber für die Kasseler Ortsgruppe des Deutschen Hanfverbands. Komm vorbei und tausch dich aus.",
    dhvFlyer: "Offenes Treffen im Dezember",
    dhvDate: "Donnerstag, 17. Dezember 2026, ab 19 Uhr",
    dhvLink: "Hier gucken auf DHV Kassel",
  },
  en: {
    title: "Events at Haze & Chill",
    subtitle: "Monthly community nights, specials and meetups right at our café in Kassel.",
    allEventsCta: "All events & details",
    livingSoilSchedule: "First Friday of every month",
    livingSoilBody:
      "Once a month, we host the Kassel Canna Cup at the café together with the Living Soil Crew — find all 2027 dates right here.",
    livingSoilFlyer: "Kassel Canna Cup · 2027 Dates",
    livingSoilDate: "First Friday from 8 pm (Starts: 8 Jan 2027)",
    livingSoilLink: "2027 dates on DHV Kassel",
    dhvTitle: "Open meeting of the DHV Kassel local chapter",
    dhvSchedule: "Third Thursday of every month",
    dhvBody:
      "We host the Kassel chapter of the German Hemp Association. Drop by to meet the group and join the conversation.",
    dhvFlyer: "December open meeting",
    dhvDate: "Thursday, 17 December 2026 from 7 pm",
    dhvLink: "View on DHV Kassel",
  },
} as const;

export function EventsSection() {
  const { locale } = useLanguage();
  const copy = sectionCopy[locale];
  const christmas = christmasEventCopy[locale];
  const leadPhoto = christmasEventPhotos[0];
  const stripPhotos = christmasEventPhotos.slice(1, 4);

  const events = [
    {
      title: "Living Soil Crew",
      schedule: copy.livingSoilSchedule,
      body: copy.livingSoilBody,
      flyer: copy.livingSoilFlyer,
      date: copy.livingSoilDate,
      dateTime: "2027-01-08T20:00:00+01:00",
      image: "/events/canna-cup-termine-2027.jpg",
      width: 768,
      height: 1024,
      href: "https://www.dhvkassel.de/veranstaltungen/kasseler-canna-cup-termine-2027/",
      linkLabel: copy.livingSoilLink,
    },
    {
      title: copy.dhvTitle,
      schedule: copy.dhvSchedule,
      body: copy.dhvBody,
      flyer: copy.dhvFlyer,
      date: copy.dhvDate,
      dateTime: "2026-12-17T19:00:00+01:00",
      image: "/events/dhv-treffen-17-dezember-2026.png",
      width: 1120,
      height: 1400,
      href: "https://www.dhvkassel.de/veranstaltungen/dhv-treffen-17-dezember-2026/",
      linkLabel: copy.dhvLink,
    },
  ];

  return (
    <section
      id="events"
      aria-labelledby="home-events-heading"
      className="relative scroll-mt-20 border-t border-white/5 bg-[#090909] py-20 sm:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_55%_at_50%_0%,rgba(109,40,217,0.18),transparent_60%)]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <header className="mx-auto max-w-3xl text-center">
          <h2
            id="home-events-heading"
            className="font-display text-3xl font-bold text-white sm:text-5xl"
          >
            <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-violet-300 bg-clip-text text-transparent">
              {copy.title}
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-violet-200/70">
            {copy.subtitle}
          </p>
          <p className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-emerald-300/90 sm:text-sm">
            <MapPin className="h-4 w-4 shrink-0" aria-hidden />
            {siteLegal.addressLine1} · {siteLegal.addressLine2}
          </p>
        </header>

        {/* Featured latest event recap: Living Soil Crew Christmas Event */}
        <article
          id="christmas-event"
          className="mt-12 overflow-hidden rounded-3xl border border-emerald-400/25 bg-white/[0.04] backdrop-blur-md"
        >
          <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[1.08fr_1fr] lg:items-center lg:gap-8">
            <div className="space-y-3">
              <Link
                href="/events#christmas-event"
                className="group relative block aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-black/40"
              >
                <Image
                  src={leadPhoto.src}
                  alt={leadPhoto.alt[locale]}
                  fill
                  sizes="(min-width: 1024px) 560px, 92vw"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </Link>
              <div className="grid grid-cols-3 gap-3">
                {stripPhotos.map((photo) => (
                  <Link
                    key={photo.src}
                    href="/events#christmas-event"
                    className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-black/40"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt[locale]}
                      fill
                      sizes="(min-width: 1024px) 180px, 30vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-start">
              <p className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
                <CalendarDays className="h-4 w-4 shrink-0" aria-hidden />
                <time dateTime="2026-12-04T19:00:00+01:00">{christmas.date}</time>
              </p>
              <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                {christmas.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-violet-200/85">
                {christmas.subtitle}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-violet-100/80 sm:text-base">
                {christmas.recapLead}
              </p>

              <ul className="mt-5 grid w-full gap-2.5 sm:grid-cols-3">
                {christmas.highlights.map((item) => (
                  <li
                    key={item.label}
                    className="rounded-2xl border border-white/10 bg-black/30 p-3"
                  >
                    <p className="text-xs font-semibold text-emerald-300">{item.label}</p>
                    <p className="mt-1 text-xs leading-relaxed text-violet-100/70">
                      {item.text}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/events#christmas-event"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-emerald-400 px-5 text-sm font-semibold text-black transition-colors hover:bg-emerald-300"
                >
                  <Film className="h-4 w-4 shrink-0" aria-hidden />
                  {christmas.galleryCta}
                </Link>
                <a
                  href={DHV_KASSEL_CHRISTMAS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-violet-400/45 bg-violet-500/10 px-5 text-sm font-semibold text-violet-100 transition-colors hover:border-emerald-400 hover:text-emerald-300"
                >
                  {christmas.dhvCta}
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden />
                </a>
              </div>
              <p className="mt-4 text-xs text-violet-200/55">{christmas.mediaCredit}</p>
            </div>
          </div>
        </article>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {events.map((event) => (
            <article
              key={event.image}
              className="flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-md transition-colors duration-300 hover:border-emerald-400/35"
            >
              <div className="flex flex-1 flex-col items-start p-5 sm:p-7">
                <p className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
                  <CalendarDays className="h-4 w-4 shrink-0" aria-hidden />
                  {event.schedule}
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold text-white">
                  {event.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-violet-100/75">
                  {event.body}
                </p>
                <a
                  href={event.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-violet-400/40 px-4 text-sm font-medium text-violet-100 transition-colors hover:border-emerald-400 hover:text-emerald-300"
                >
                  {event.linkLabel}
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              </div>
              <figure className="border-t border-white/10 p-5 sm:p-7">
                <figcaption className="mb-4">
                  <span className="block font-semibold text-white">
                    {event.flyer}
                  </span>
                  <time
                    dateTime={event.dateTime}
                    className="mt-1 block text-sm text-violet-100/75"
                  >
                    {event.date}
                  </time>
                </figcaption>
                <Image
                  src={event.image}
                  alt={event.flyer}
                  width={event.width}
                  height={event.height}
                  sizes="(min-width: 768px) 520px, 90vw"
                  className="h-auto w-full rounded-xl"
                />
              </figure>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/events"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-6 text-sm font-medium text-violet-100 transition-colors hover:border-emerald-400/45 hover:text-emerald-200"
          >
            {copy.allEventsCta}
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
