"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { siteLegal } from "@/config/site-legal";
import { useLanguage } from "@/i18n/language-provider";

const sectionCopy = {
  de: {
    eyebrow: "Events & Community",
    title: "Events im Haze & Chill",
    subtitle: "Unsere monatlichen Community-Abende, Specials & Treffen direkt im Café in Kassel.",
    allEventsCta: "Alle Events & Details",
    livingSoilSchedule: "Jeden ersten Freitag im Monat",
    livingSoilBody:
      "Einmal im Monat veranstalten wir gemeinsam mit der Living Soil Crew einen Abend bei uns im Café.",
    livingSoilFlyer: "Kasseler Canna-Cup · Christmas Edition",
    livingSoilDate: "Freitag, 4. Dezember 2026, um 19 Uhr",
    dhvTitle: "Offenes Treffen der DHV-Ortsgruppe Kassel",
    dhvSchedule: "Jeden dritten Donnerstag im Monat",
    dhvBody:
      "Wir sind Gastgeber für die Kasseler Ortsgruppe des Deutschen Hanfverbands. Komm vorbei und tausch dich aus.",
    dhvFlyer: "Offenes Treffen im November",
    dhvDate: "Donnerstag, 19. November 2026, ab 19 Uhr",
    dhvLink: "Website der Ortsgruppe Kassel",
  },
  en: {
    eyebrow: "Events & Community",
    title: "Events at Haze & Chill",
    subtitle: "Monthly community nights, specials and meetups right at our café in Kassel.",
    allEventsCta: "All events & details",
    livingSoilSchedule: "First Friday of every month",
    livingSoilBody:
      "Once a month, we host an evening at the café together with the Living Soil Crew.",
    livingSoilFlyer: "Kassel Canna Cup · Christmas Edition",
    livingSoilDate: "Friday, 4 December 2026 at 7 pm",
    dhvTitle: "Open meeting of the DHV Kassel local chapter",
    dhvSchedule: "Third Thursday of every month",
    dhvBody:
      "We host the Kassel chapter of the German Hemp Association. Drop by to meet the group and join the conversation.",
    dhvFlyer: "November open meeting",
    dhvDate: "Thursday, 19 November 2026 from 7 pm",
    dhvLink: "Kassel chapter website",
  },
} as const;

export function EventsSection() {
  const { locale } = useLanguage();
  const copy = sectionCopy[locale];

  const events = [
    {
      title: "Living Soil Crew",
      schedule: copy.livingSoilSchedule,
      body: copy.livingSoilBody,
      flyer: copy.livingSoilFlyer,
      date: copy.livingSoilDate,
      dateTime: "2026-12-04T19:00:00+01:00",
      image: "/events/canna-cup-dezember.png",
      width: 1080,
      height: 1350,
    },
    {
      title: copy.dhvTitle,
      schedule: copy.dhvSchedule,
      body: copy.dhvBody,
      flyer: copy.dhvFlyer,
      date: copy.dhvDate,
      dateTime: "2026-11-19T19:00:00+01:00",
      image: "/events/dhv-kassel-november.png",
      width: 1122,
      height: 1402,
      href: "https://www.dhvkassel.de/",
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
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-300/90">
            {copy.eyebrow}
          </p>
          <h2
            id="home-events-heading"
            className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl"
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

        <div className="mt-12 grid gap-6 md:grid-cols-2">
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
                {event.href ? (
                  <a
                    href={event.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-violet-400/40 px-4 text-sm font-medium text-violet-100 transition-colors hover:border-emerald-400 hover:text-emerald-300"
                  >
                    {copy.dhvLink}
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                ) : null}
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
