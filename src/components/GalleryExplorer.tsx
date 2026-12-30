"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCampus } from "@/components/CampusProvider";
import { usePhase2Store } from "@/components/Phase2StoreProvider";
import { CampusBadge } from "@/components/CampusBadge";
import { filterGallery } from "@/services/pwioiService";

export function GalleryExplorer({ compactHeading }: { compactHeading?: boolean }) {
  const { campus, setCampus, buildCampusHref } = useCampus();
  const { publishedGallery, publishedEvents } = usePhase2Store();

  const [eventFilter, setEventFilter] = useState<string>("all");
  const [yearFilter, setYearFilter] = useState<number | "all">("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const availableYears = useMemo(() => {
    const yrs = Array.from(new Set(publishedGallery.map((g) => g.year))).sort(
      (a, b) => b - a
    );
    return yrs;
  }, [publishedGallery]);

  const items = useMemo(() => {
    return filterGallery(publishedGallery, {
      campus,
      eventId: eventFilter,
      year: yearFilter,
    });
  }, [campus, eventFilter, publishedGallery, yearFilter]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, items.length]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <div>
      <div className="flex flex-col gap-4 rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          {compactHeading ? (
            <h2 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-[var(--campus-dark)]">
              Campus Photo Gallery
            </h2>
          ) : (
            <p className="text-sm font-semibold text-[var(--campus-dark)]">
              Showing {items.length} authentic campus photographs
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <label
              htmlFor="gallery-event-filter"
              className="text-xs font-semibold uppercase text-[var(--campus-text-muted)]"
            >
              Event
            </label>
            <select
              id="gallery-event-filter"
              value={eventFilter}
              onChange={(e) => setEventFilter(e.target.value)}
              className="min-h-[44px] rounded-md border border-[var(--campus-border)] bg-[var(--campus-bg)] px-3 py-2 text-sm text-[var(--campus-dark)]"
            >
              <option value="all">All Events</option>
              {publishedEvents.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  {ev.title}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="gallery-year-filter"
              className="text-xs font-semibold uppercase text-[var(--campus-text-muted)]"
            >
              Year
            </label>
            <select
              id="gallery-year-filter"
              value={yearFilter}
              onChange={(e) =>
                setYearFilter(
                  e.target.value === "all" ? "all" : Number(e.target.value)
                )
              }
              className="min-h-[44px] rounded-md border border-[var(--campus-border)] bg-[var(--campus-bg)] px-3 py-2 text-sm text-[var(--campus-dark)]"
            >
              <option value="all">All Years</option>
              {availableYears.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="mt-6 rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-6">
          <p className="font-semibold text-[var(--campus-dark)]">
            No gallery photographs match these filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setCampus("all");
              setEventFilter("all");
              setYearFilter("all");
            }}
            className="mt-3 min-h-[44px] rounded-md bg-[var(--campus-primary)] px-4 py-2 text-sm font-semibold text-white"
          >
            Reset Gallery Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <figure
              key={item.id}
              className="flex flex-col overflow-hidden rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)]"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Open full view: ${item.caption}`}
                className="group relative block w-full overflow-hidden text-left"
              >
                <img
                  src={item.imageUrl}
                  alt={item.alt}
                  width={480}
                  height={320}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </button>
              <figcaption className="flex flex-1 flex-col justify-between gap-2 p-4">
                <div className="flex items-center justify-between gap-2">
                  <CampusBadge campus={item.campus} />
                  <span className="text-xs font-medium text-[var(--campus-text-muted)]">
                    {item.year} · {item.clubName}
                  </span>
                </div>
                <p className="text-sm text-[var(--campus-dark)]">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {/* Accessible Lightbox Modal (Esc + Arrow Left/Right + 44x44px controls) */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--campus-border-subtle)] px-4 py-3">
              <div className="flex items-center gap-2">
                <CampusBadge campus={activeItem.campus} />
                <span className="text-sm font-semibold text-[var(--campus-dark)]">
                  {activeIndex + 1} / {items.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close photo lightbox"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--campus-border)] text-[var(--campus-dark)] hover:bg-[var(--campus-bg)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="bg-black">
              <img
                src={activeItem.imageUrl}
                alt={activeItem.alt}
                className="max-h-[65vh] w-full object-contain"
              />
            </div>

            <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold text-[var(--campus-dark)]">
                  {activeItem.caption}
                </p>
                <p className="mt-0.5 text-xs text-[var(--campus-text-muted)]">
                  {activeItem.eventTitle} · {activeItem.clubName} ({activeItem.year})
                </p>
              </div>

              <div className="flex items-center gap-2">
                {activeItem.eventId && (
                  <Link
                    href={buildCampusHref("/events")}
                    className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--campus-border)] px-3 py-2 text-xs font-semibold text-[var(--campus-dark)]"
                  >
                    View Events
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + items.length) % items.length
                    )
                  }
                  aria-label="Previous photo"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--campus-border)] bg-[var(--campus-bg)] text-[var(--campus-dark)]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % items.length)
                  }
                  aria-label="Next photo"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--campus-border)] bg-[var(--campus-bg)] text-[var(--campus-dark)]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
