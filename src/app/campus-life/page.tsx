"use client";

import React from "react";
import Link from "next/link";
import { Building2, ShieldCheck, Users, Wifi } from "lucide-react";
import { getCampusMeta } from "@/config/site";
import { useCampus } from "@/components/CampusProvider";
import { usePhase2Store } from "@/components/Phase2StoreProvider";
import { GalleryExplorer } from "@/components/GalleryExplorer";
import { CampusBadge } from "@/components/CampusBadge";

export default function CampusLifePage() {
  const { campus, buildCampusHref } = useCampus();
  const { clubs, publishedEvents } = usePhase2Store();
  const activeMeta = getCampusMeta(campus);

  const localHighlights = publishedEvents
    .filter((e) => campus === "all" || e.campus === campus)
    .slice(0, 3);
  const localClubs = clubs
    .filter((c) => campus === "all" || c.campus === campus)
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
      <header className="max-w-3xl">
        <span className="inline-block rounded bg-[var(--campus-secondary)] px-2.5 py-1 text-xs font-semibold text-[var(--campus-dark)]">
          Campus Life · {activeMeta.label}
        </span>
        <h1 className="mt-3 font-[family-name:var(--font-jakarta)] text-[28px] font-bold leading-tight text-[var(--campus-dark)] sm:text-[40px]">
          Student Life, Facilities &amp; Communities
        </h1>
        <p className="mt-2 text-[15px] text-[var(--campus-text-muted)]">
          {activeMeta.tagline} Verified student spaces, club activities, and
          campus photography across Bengaluru, Noida, Pune, and Lucknow.
        </p>
      </header>

      {/* Facilities & Residential Context */}
      <section className="mt-8 grid gap-5 md:grid-cols-3">
        <div className="rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-5">
          <Building2 className="h-5 w-5 text-[var(--campus-primary)]" aria-hidden="true" />
          <h2 className="mt-3 font-[family-name:var(--font-jakarta)] text-lg font-bold text-[var(--campus-dark)]">
            Learning &amp; Maker Spaces
          </h2>
          <p className="mt-1.5 text-sm text-[var(--campus-text-muted)]">
            Smart classrooms, project build studios, dedicated libraries, and
            hardware/robotics zones across all four city campuses.
          </p>
        </div>

        <div className="rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-5">
          <Wifi className="h-5 w-5 text-[var(--campus-primary)]" aria-hidden="true" />
          <h2 className="mt-3 font-[family-name:var(--font-jakarta)] text-lg font-bold text-[var(--campus-dark)]">
            Bengaluru Residential Hostels
          </h2>
          <p className="mt-1.5 text-sm text-[var(--campus-text-muted)]">
            Twin-sharing rooms, hygienic dining halls, high-speed Wi-Fi, and
            24/7 security are available specifically at the Bengaluru campus.
          </p>
        </div>

        <div className="rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-5">
          <ShieldCheck className="h-5 w-5 text-[var(--campus-primary)]" aria-hidden="true" />
          <h2 className="mt-3 font-[family-name:var(--font-jakarta)] text-lg font-bold text-[var(--campus-dark)]">
            Student Support &amp; Safety
          </h2>
          <p className="mt-1.5 text-sm text-[var(--campus-text-muted)]">
            Transparent anti-ragging, code of conduct, and dedicated student
            success support via studentsuccess@pwioi.com.
          </p>
        </div>
      </section>

      {/* Latest Highlights & Clubs for Selected Campus */}
      <section className="mt-12 grid gap-8 lg:grid-cols-2">
        <div className="rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-[var(--campus-dark)]">
              Latest Highlights ({activeMeta.label})
            </h2>
            <Link
              href={buildCampusHref("/events")}
              className="text-sm font-semibold text-[var(--campus-primary)] underline"
            >
              All events
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-[var(--campus-border-subtle)]">
            {localHighlights.map((evt) => (
              <li key={evt.id} className="py-3">
                <div className="flex items-center gap-2">
                  <CampusBadge campus={evt.campus} />
                  <span className="text-xs text-[var(--campus-text-muted)]">
                    {evt.dateISO}
                  </span>
                </div>
                <Link
                  href={buildCampusHref(`/events/${evt.slug}`)}
                  className="mt-1 block font-semibold text-[var(--campus-dark)] hover:underline"
                >
                  {evt.title}
                </Link>
                <p className="mt-0.5 text-xs text-[var(--campus-text-muted)]">
                  {evt.recapSummary ?? evt.description}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-[family-name:var(--font-jakarta)] text-xl font-bold text-[var(--campus-dark)]">
              <Users className="h-5 w-5 text-[var(--campus-primary)]" aria-hidden="true" />
              <span>Active Student Clubs</span>
            </h2>
            <Link
              href={buildCampusHref("/clubs")}
              className="text-sm font-semibold text-[var(--campus-primary)] underline"
            >
              Browse directory
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-[var(--campus-border-subtle)]">
            {localClubs.map((club) => (
              <li key={club.id} className="py-3">
                <div className="flex items-center justify-between gap-2">
                  <Link
                    href={buildCampusHref(`/clubs/${club.slug}`)}
                    className="font-semibold text-[var(--campus-dark)] hover:underline"
                  >
                    {club.name}
                  </Link>
                  <CampusBadge campus={club.campus} />
                </div>
                <p className="mt-1 text-xs text-[var(--campus-text-muted)]">
                  {club.recentActivities[0]}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Integrated Gallery */}
      <section className="mt-12">
        <GalleryExplorer compactHeading />
      </section>
    </div>
  );
}
