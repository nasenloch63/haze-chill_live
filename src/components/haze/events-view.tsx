"use client";

import Image from "next/image";
import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { EventMediaGallery } from "@/components/haze/event-media-gallery";
import { SiteFooter } from "@/components/haze/site-footer";
import { SiteNavbar } from "@/components/haze/site-navbar";
import { siteLegal } from "@/config/site-legal";
import {
  christmasEventCopy,
  DHV_KASSEL_CHRISTMAS_URL,
  DHV_KASSEL_HOME_URL,
} from "@/data/christmas-event";
import { useLanguage } from "@/i18n/language-provider";

const copy = {
  de: {
    title: "Events im Haze & Chill",
    intro: "Rückblick auf das Living Soil Crew Christmas Event sowie unsere monatlichen Veranstaltungen im Café in Kassel.",
    monthlyHeading: "Monatliche Formate & Flyer",
    livingSoilSchedule: "Jeden ersten Freitag im Monat",
    livingSoilBody: "Einmal im Monat veranstalten wir gemeinsam mit der Living Soil Crew einen Abend bei uns im Café.",
    livingSoilFlyer: "Kasseler Canna-Cup · Christmas Edition",
    livingSoilDate: "Freitag, 4. Dezember 2026, um 19 Uhr",
    dhvTitle: "Offenes Treffen der DHV-Ortsgruppe Kassel",
    dhvSchedule: "Jeden dritten Donnerstag im Monat",
    dhvBody: "Wir sind Gastgeber für die Kasseler Ortsgruppe des Deutschen Hanfverbands. Beim offenen Treffen kannst du die Ortsgruppe kennenlernen und dich mit ihr austauschen.",
    dhvFlyer: "Offenes Treffen im November",
    dhvDate: "Donnerstag, 19. November 2026, ab 19 Uhr",
    dhvLink: "Hier gucken auf DHV Kassel",
  },
  en: {
    title: "Events at Haze & Chill",
    intro: "Recap of the Living Soil Crew Christmas Event alongside our monthly community gatherings in Kassel.",
    monthlyHeading: "Monthly Events & Flyers",
    livingSoilSchedule: "First Friday of every month",
    livingSoilBody: "Once a month, we put on an evening at the café together with the Living Soil Crew.",
    livingSoilFlyer: "Kassel Canna Cup · Christmas Edition",
    livingSoilDate: "Friday, 4 December 2026 at 7 pm",
    dhvTitle: "Open meeting of the DHV Kassel local chapter",
    dhvSchedule: "Third Thursday of every month",
    dhvBody: "We host the Kassel chapter of the German Hemp Association. Come along to the open meeting to get to know the group and join the conversation.",
    dhvFlyer: "November open meeting",
    dhvDate: "Thursday, 19 November 2026 from 7 pm",
    dhvLink: "View on DHV Kassel",
  },
};

export function EventsView() {
  const { locale } = useLanguage();
  const t = copy[locale];
  const christmas = christmasEventCopy[locale];

  const events = [
    {
      title: "Living Soil Crew",
      schedule: t.livingSoilSchedule,
      body: t.livingSoilBody,
      flyer: t.livingSoilFlyer,
      date: t.livingSoilDate,
      dateTime: "2026-12-04T19:00:00+01:00",
      image: "/events/canna-cup-dezember.png",
      width: 1080,
      height: 1350,
      href: DHV_KASSEL_CHRISTMAS_URL,
      linkLabel: christmas.dhvCta,
    },
    {
      title: t.dhvTitle,
      schedule: t.dhvSchedule,
      body: t.dhvBody,
      flyer: t.dhvFlyer,
      date: t.dhvDate,
      dateTime: "2026-11-19T19:00:00+01:00",
      image: "/events/dhv-kassel-november.png",
      width: 1122,
      height: 1402,
      href: DHV_KASSEL_HOME_URL,
      linkLabel: t.dhvLink,
    },
  ];

  return (
    <>
      <SiteNavbar />
      <main className="bg-[#08060a] bg-[radial-gradient(ellipse_at_top_left,rgba(109,40,217,0.22),transparent_55%)] px-5 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">
            {t.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base text-violet-100/75 sm:text-lg">
            {t.intro}
          </p>
          <p className="mt-4 flex items-center gap-2 text-sm text-emerald-300">
            <MapPin className="h-4 w-4 shrink-0" aria-hidden />
            {siteLegal.addressLine1} · {siteLegal.addressLine2}
          </p>

          {/* Featured Living Soil Crew Christmas Event Recap + Media Gallery */}
          <section
            id="christmas-event"
            aria-labelledby="christmas-event-heading"
            className="mt-10 scroll-mt-24 rounded-3xl border border-emerald-400/25 bg-white/[0.04] p-6 sm:p-9"
          >
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
                  <CalendarDays className="h-4 w-4 shrink-0" aria-hidden />
                  <time dateTime="2026-12-04T19:00:00+01:00">{christmas.date}</time>
                </p>
                <h2
                  id="christmas-event-heading"
                  className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
                >
                  {christmas.title}
                </h2>
                <p className="mt-1 text-base font-medium text-violet-200/85">
                  {christmas.subtitle}
                </p>
              </div>
              <a
                href={DHV_KASSEL_CHRISTMAS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-full bg-emerald-400 px-5 text-sm font-semibold text-black transition-colors hover:bg-emerald-300 lg:self-end"
              >
                {christmas.dhvCta}
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden />
              </a>
            </div>

            <div className="mt-6 space-y-3 text-sm leading-relaxed text-violet-100/80 sm:text-base">
              <p>{christmas.recapLead}</p>
              <p>{christmas.recapDetail}</p>
            </div>

            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {christmas.highlights.map((item) => (
                <li
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-black/35 p-4"
                >
                  <p className="text-sm font-semibold text-emerald-300">{item.label}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-violet-100/75">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-10 border-t border-white/10 pt-8">
              <EventMediaGallery />
            </div>
          </section>

          <section aria-labelledby="monthly-events-heading" className="mt-14">
            <h2
              id="monthly-events-heading"
              className="font-display text-2xl font-bold text-white sm:text-3xl"
            >
              {t.monthlyHeading}
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {events.map((event) => (
                <article
                  key={event.image}
                  className="flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04]"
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
                      <span className="block font-semibold text-white">{event.flyer}</span>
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
                      sizes="(min-width: 768px) 450px, 90vw"
                      className="h-auto w-full rounded-xl"
                    />
                  </figure>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
