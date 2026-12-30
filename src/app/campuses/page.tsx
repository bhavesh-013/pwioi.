"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { CAMPUSES, type CityCampusId } from "@/config/site";
import { useCampus } from "@/components/CampusProvider";
import { usePhase2Store } from "@/components/Phase2StoreProvider";

export default function CampusesPage() {
  const { campus, setCampus } = useCampus();
  const { clubs, publishedEvents } = usePhase2Store();
  const cityCampuses = CAMPUSES.filter((c) => c.id !== "all");

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
      <header className="max-w-3xl">
        <h1 className="font-[family-name:var(--font-jakarta)] text-[28px] font-bold leading-tight text-[var(--campus-dark)] sm:text-[40px]">
          PWIOI Campuses Across India
        </h1>
        <p className="mt-3 text-[15px] text-[var(--campus-text-muted)] sm:text-base">
          One shared academic standard across four city hubs: Bengaluru, Noida,
          Pune, and Lucknow. Activate any campus below to apply its theme and
          pre-filter events, clubs, and galleries site-wide.
        </p>
      </header>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {cityCampuses.map((c) => {
          const cityId = c.id as CityCampusId;
          const isSelected = campus === cityId;
          const cityClubs = clubs.filter((club) => club.campus === cityId).length;
          const cityEvents = publishedEvents.filter(
            (evt) => evt.campus === cityId
          ).length;

          return (
            <article
              key={c.id}
              className={`flex flex-col overflow-hidden rounded-lg border bg-[var(--campus-surface)] ${
                isSelected
                  ? "border-[var(--campus-primary)] ring-2 ring-[var(--campus-primary)]/20"
                  : "border-[var(--campus-border)]"
              }`}
            >
              <img
                src={c.heroImage}
                alt={c.heroAlt ?? `PWIOI ${c.label}`}
                width={640}
                height={360}
                className="aspect-[16/9] w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-[family-name:var(--font-jakarta)] text-2xl font-bold text-[var(--campus-dark)]">
                      PWIOI {c.label}
                    </h2>
                    <p className="text-xs font-medium text-[var(--campus-text-muted)]">
                      {c.cityState} · Est. {c.established} · Theme: {c.themeName}
                    </p>
                  </div>
                  <span className="rounded-md bg-[var(--campus-secondary)] px-2.5 py-1 text-xs font-semibold text-[var(--campus-dark)]">
                    {c.studentCountLabel}
                  </span>
                </div>

                <p className="mt-3 text-sm text-[var(--campus-text-muted)]">
                  {c.tagline}
                </p>

                <p className="mt-3 flex items-start gap-2 text-xs text-[var(--campus-text-muted)]">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--campus-primary)]"
                    aria-hidden="true"
                  />
                  <span>{c.address}</span>
                </p>

                {c.highlights && (
                  <ul className="mt-4 space-y-1.5 border-t border-[var(--campus-border-subtle)] pt-4 text-sm text-[var(--campus-dark)]">
                    {c.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--campus-primary)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-4 flex gap-4 text-xs font-semibold text-[var(--campus-text-muted)]">
                  <span>{cityClubs} Active Clubs listed</span>
                  <span>·</span>
                  <span>{cityEvents} Campus Events</span>
                </div>

                <div className="mt-5 flex flex-wrap gap-3 border-t border-[var(--campus-border-subtle)] pt-4">
                  <button
                    type="button"
                    onClick={() => setCampus(cityId)}
                    className={`min-h-[44px] flex-1 rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                      isSelected
                        ? "bg-[var(--campus-primary)] text-white"
                        : "border border-[var(--campus-primary)] bg-[var(--campus-surface)] text-[var(--campus-dark)] hover:bg-[var(--campus-secondary)]"
                    }`}
                  >
                    {isSelected
                      ? `${c.label} Active Site-Wide`
                      : `Activate ${c.label} View`}
                  </button>
                  <Link
                    href={`/campuses/${c.id}?campus=${c.id}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--campus-border)] bg-[var(--campus-bg)] px-4 py-2 text-sm font-semibold text-[var(--campus-dark)] hover:bg-[var(--campus-secondary)]"
                  >
                    <span>Campus Guide</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
