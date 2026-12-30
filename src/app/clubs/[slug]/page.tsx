"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Award, Calendar, CheckCircle2, Trophy, Users } from "lucide-react";
import { useCampus } from "@/components/CampusProvider";
import { usePhase2Store } from "@/components/Phase2StoreProvider";
import { CampusBadge } from "@/components/CampusBadge";

export default function ClubDetailPage() {
  const params = useParams<{ slug: string }>();
  const { buildCampusHref } = useCampus();
  const { clubs, publishedEvents } = usePhase2Store();

  const club = clubs.find((c) => c.slug === params.slug);

  if (!club) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6">
        <div className="rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-8">
          <h1 className="font-[family-name:var(--font-jakarta)] text-2xl font-bold text-[var(--campus-dark)]">
            Club not found
          </h1>
          <Link
            href={buildCampusHref("/clubs")}
            className="mt-4 inline-flex min-h-[44px] items-center rounded-md bg-[var(--campus-primary)] px-4 py-2 text-sm font-semibold text-white"
          >
            Back to Clubs
          </Link>
        </div>
      </div>
    );
  }

  const hostedEvents = publishedEvents.filter((e) => e.clubId === club.id);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
      <Link
        href={buildCampusHref("/clubs")}
        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--campus-primary)] underline underline-offset-4"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>All Clubs</span>
      </Link>

      <div className="mt-5 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <CampusBadge campus={club.campus} />
            <span className="rounded border border-[var(--campus-border)] bg-[var(--campus-surface)] px-2.5 py-0.5 text-xs font-semibold text-[var(--campus-dark)]">
              {club.category}
            </span>
          </div>

          <h1 className="mt-3 font-[family-name:var(--font-jakarta)] text-[28px] font-bold leading-tight text-[var(--campus-dark)] sm:text-[40px]">
            {club.name}
          </h1>

          <p className="mt-3 text-base text-[var(--campus-text-muted)]">
            {club.description}
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-4 rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-5 sm:grid-cols-4">
            <div>
              <dt className="text-xs text-[var(--campus-text-muted)]">President</dt>
              <dd className="mt-1 text-sm font-bold text-[var(--campus-dark)]">
                {club.presidentName}
                <span className="block text-xs font-medium text-[var(--campus-text-muted)]">
                  {club.presidentBatch}
                </span>
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--campus-text-muted)]">Members</dt>
              <dd className="mt-1 font-[family-name:var(--font-jakarta)] text-xl font-bold text-[var(--campus-dark)]">
                {club.memberCount}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--campus-text-muted)]">
                Approved Events
              </dt>
              <dd className="mt-1 font-[family-name:var(--font-jakarta)] text-xl font-bold text-[var(--campus-dark)]">
                {club.approvedEventsCount}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--campus-text-muted)]">
                Semester Points
              </dt>
              <dd className="mt-1 font-[family-name:var(--font-jakarta)] text-xl font-bold text-[var(--campus-primary)]">
                {club.semesterPoints}
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-5">
          <img
            src={club.coverImage}
            alt={club.coverAlt}
            width={640}
            height={420}
            className="aspect-[4/3] w-full rounded-lg border border-[var(--campus-border)] object-cover"
          />
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <section className="rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-5">
          <h2 className="flex items-center gap-2 font-[family-name:var(--font-jakarta)] text-lg font-bold text-[var(--campus-dark)]">
            <Users className="h-5 w-5 text-[var(--campus-primary)]" aria-hidden="true" />
            <span>Recent Activities</span>
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-[var(--campus-text-muted)]">
            {club.recentActivities.map((act) => (
              <li key={act} className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--campus-primary)]"
                  aria-hidden="true"
                />
                <span>{act}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-5">
          <h2 className="flex items-center gap-2 font-[family-name:var(--font-jakarta)] text-lg font-bold text-[var(--campus-dark)]">
            <Award className="h-5 w-5 text-[var(--campus-primary)]" aria-hidden="true" />
            <span>Club Achievements</span>
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-[var(--campus-text-muted)]">
            {club.achievements.map((ach) => (
              <li key={ach} className="flex items-start gap-2">
                <Trophy
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--campus-primary)]"
                  aria-hidden="true"
                />
                <span>{ach}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-5">
          <h2 className="flex items-center gap-2 font-[family-name:var(--font-jakarta)] text-lg font-bold text-[var(--campus-dark)]">
            <Calendar className="h-5 w-5 text-[var(--campus-primary)]" aria-hidden="true" />
            <span>Hosted Events</span>
          </h2>
          <ul className="mt-3 space-y-3 text-sm">
            {hostedEvents.map((evt) => (
              <li key={evt.id}>
                <Link
                  href={buildCampusHref(`/events/${evt.slug}`)}
                  className="font-semibold text-[var(--campus-dark)] hover:underline"
                >
                  {evt.title}
                </Link>
                <p className="text-xs text-[var(--campus-text-muted)]">
                  {evt.dateISO} · {evt.venue}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-[var(--campus-border-subtle)] pt-3">
            <Link
              href={buildCampusHref("/leaderboard")}
              className="text-xs font-semibold text-[var(--campus-primary)] underline"
            >
              Inspect club scoring breakdown on Leaderboard →
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
