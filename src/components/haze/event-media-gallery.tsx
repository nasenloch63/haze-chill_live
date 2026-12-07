"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Maximize2, X } from "lucide-react";
import {
  christmasEventCopy,
  christmasEventPhotos,
  christmasEventVideos,
} from "@/data/christmas-event";
import { useLanguage } from "@/i18n/language-provider";

export function EventMediaGallery() {
  const { locale } = useLanguage();
  const copy = christmasEventCopy[locale];
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(
    () =>
      setActiveIndex((index) =>
        index === null
          ? null
          : (index - 1 + christmasEventPhotos.length) % christmasEventPhotos.length
      ),
    []
  );
  const next = useCallback(
    () =>
      setActiveIndex((index) =>
        index === null ? null : (index + 1) % christmasEventPhotos.length
      ),
    []
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      else if (event.key === "ArrowLeft") prev();
      else if (event.key === "ArrowRight") next();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, close, prev, next]);

  const current = activeIndex !== null ? christmasEventPhotos[activeIndex] : null;

  return (
    <div className="space-y-10">
      <div>
        <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
          {copy.photosHeading}
        </h3>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {christmasEventPhotos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`${photo.alt[locale]} – ${copy.openFull}`}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 bg-black/40 text-left transition-colors duration-200 hover:border-emerald-400/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
            >
              <Image
                src={photo.src}
                alt={photo.alt[locale]}
                fill
                sizes="(min-width: 768px) 320px, 48vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <span
                aria-hidden="true"
                className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white/85 backdrop-blur-md transition-colors group-hover:border-emerald-400/50 group-hover:text-emerald-300"
              >
                <Maximize2 className="h-3.5 w-3.5" />
              </span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
          {copy.videosHeading}
        </h3>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {christmasEventVideos.map((video) => (
            <div
              key={video.src}
              className="overflow-hidden rounded-2xl border border-white/10 bg-black/50"
            >
              <video
                controls
                playsInline
                preload="none"
                poster={video.poster}
                aria-label={video.label[locale]}
                className="aspect-[9/16] w-full bg-black object-cover"
              >
                <source src={video.src} type="video/mp4" />
                <a href={video.src}>{copy.videoFallback}</a>
              </video>
            </div>
          ))}
        </div>
      </div>

      <p className="text-xs text-violet-200/60">{copy.mediaCredit}</p>

      {current && activeIndex !== null ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={current.alt[locale]}
          onClick={close}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col gap-3"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between text-sm text-white/80">
              <span className="font-medium tabular-nums">
                {activeIndex + 1} / {christmasEventPhotos.length}
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={current.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={copy.originalLabel}
                  title={copy.originalLabel}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={close}
                  aria-label={copy.closeLabel}
                  title={copy.closeLabel}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center">
              <button
                type="button"
                onClick={prev}
                aria-label={copy.prevLabel}
                className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white backdrop-blur-md transition-colors hover:border-emerald-400/60 hover:text-emerald-300"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={current.src}
                alt={current.alt[locale]}
                className="max-h-[78vh] w-auto max-w-full rounded-2xl border border-white/10 object-contain"
              />

              <button
                type="button"
                onClick={next}
                aria-label={copy.nextLabel}
                className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white backdrop-blur-md transition-colors hover:border-emerald-400/60 hover:text-emerald-300"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
