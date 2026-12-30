"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { ArrowLeft, Calendar, CheckCircle2, MapPin, Users } from "lucide-react";
import {
  getCampusMeta,
  normalizeCampusId,
  type CityCampusId,
} from "@/config/site";
import { useCampus } from "@/components/CampusProvider";
import { usePhase2Store } from "@/components/Phase2StoreProvider";
import { filterEvents } from "@/services/pwioiService";

export default function CampusDetailPage() {
  const params = useParams<{ slug: string }>();
  const normalized = normalizeCampusId(params.slug);
  if (normalized === "all") {
    notFound();
  }
  const cityId = normalized as CityCampusId;
  const meta = getCampusMeta(cityId);
  const { setCampus, buildCampusHref } = useCampus();
  const { clubs, publishedEvents } = usePhase2Store();

  useEffect(() => {
    setCampus(cityId);
  }, [cityId, setCampus]);

  const cityClubs = clubs.filter((c) => c.campus === cityId);
  const cityEvents = filterEvents(publishedEvents, { campus: cityId });

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
      <Link
        href="/campuses"
        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--campus-primary)] underline underline-offset-4"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>All Campuses</span>
      </Link>

      <div className="mt-5 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="inline-block rounded bg-[var(--campus-secondary)] px-2.5 py-1 text-xs font-semibold text-[var(--campus-dark)]">
            {meta.cityState} · {meta.themeName} Theme Active
          </span>
          <h1 className="mt-3 font-[family-name:var(--font-jakarta)] text-[30px] font-bold leading-tight text-[var(--campus-dark)] sm:text-[42px]">
            PWIOI {meta.label} Campus
          </h1>
          <p className="mt-3 text-base text-[var(--campus-text-muted)]">
            {meta.tagline}
          </p>
          <p className="mt-4 flex items-start gap-2 text-sm text-[var(--campus-dark)]">
            <MapPin
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--campus-primary)]"
              aria-hidden="true"
            />
            <span>{meta.address}</span>
          </p>

          {meta.highlights && (
            <ul className="mt-6 space-y-2.5 rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-5 text-sm">
              {meta.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--campus-primary)]"
                    aria-hidden="true"
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={buildCampusHref("/events", cityId)}
              className="inline-flex min-h-[44px] items-center rounded-md bg-[var(--campus-primary)] px-4 py-2 text-sm font-semibold text-white"
            >
              View {meta.label} Events
            </Link>
            <Link
              href={buildCampusHref("/clubs", cityId)}
              className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--campus-border)] bg-[var(--campus-surface)] px-4 py-2 text-sm font-semibold text-[var(--campus-dark)]"
            >
              Explore {meta.label} Clubs
            </Link>
            <Link
              href={buildCampusHref("/gallery", cityId)}
              className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--campus-border)] bg-[var(--campus-surface)] px-4 py-2 text-sm font-semibold text-[var(--campus-dark)]"
            >
              Open Photo Gallery
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <img
            src={meta.heroImage}
            alt={meta.heroAlt ?? `PWIOI ${meta.label}`}
            width={640}
            height={420}
            className="aspect-[4/3] w-full rounded-lg border border-[var(--campus-border)] object-cover"
          />
        </div>
      </div>

      {/* Campus Clubs & Events Snapshot */}
      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <section className="rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-6">
          <h2 className="flex items-center gap-2 font-[family-name:var(--font-jakarta)] text-xl font-bold text-[var(--campus-dark)]">
            <Users className="h-5 w-5 text-[var(--campus-primary)]" aria-hidden="true" />
            <span>Active Clubs in {meta.label}</span>
          </h2>
          <ul className="mt-4 divide-y divide-[var(--campus-border-subtle)]">
            {cityClubs.map((club) => (
              <li key={club.id} className="py-3">
                <Link
                  href={`/clubs/${club.slug}?campus=${cityId}`}
                  className="font-semibold text-[var(--campus-dark)] hover:underline"
                >
                  {club.name}
                </Link>
                <p className="mt-1 text-xs text-[var(--campus-text-muted)]">
                  President: {club.presidentName} ({club.presidentBatch}) ·{" "}
                  {club.semesterPoints} semester pts
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-6">
          <h2 className="flex items-center gap-2 font-[family-name:var(--font-jakarta)] text-xl font-bold text-[var(--campus-dark)]">
            <Calendar className="h-5 w-5 text-[var(--campus-primary)]" aria-hidden="true" />
            <span>Recent &amp; Upcoming Events in {meta.label}</span>
          </h2>
          <ul className="mt-4 divide-y divide-[var(--campus-border-subtle)]">
            {cityEvents.map((evt) => (
              <li key={evt.id} className="py-3">
                <Link
                  href={`/events/${evt.slug}?campus=${cityId}`}
                  className="font-semibold text-[var(--campus-dark)] hover:underline"
                >
                  {evt.title}
                </Link>
                <p className="mt-1 text-xs text-[var(--campus-text-muted)]">
                  {evt.dateISO} · {evt.clubName} · {evt.venue}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
