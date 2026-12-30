"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AlertTriangle, Calendar, MapPin, RefreshCw } from "lucide-react";
import { getCampusMeta } from "@/config/site";
import { useCampus } from "@/components/CampusProvider";
import { usePhase2Store } from "@/components/Phase2StoreProvider";
import { CampusBadge } from "@/components/CampusBadge";
import { filterEvents } from "@/services/pwioiService";

export default function EventsPage() {
  const { campus, setCampus, buildCampusHref } = useCampus();
  const { publishedEvents, clubs } = usePhase2Store();

  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  const [clubId, setClubId] = useState<string>("all");
  const [simulatedError, setSimulatedError] = useState(false);

  const activeMeta = getCampusMeta(campus);

  const clubOptions = useMemo(() => {
    return campus === "all"
      ? clubs
      : clubs.filter((c) => c.campus === campus);
  }, [campus, clubs]);

  const events = useMemo(() => {
    return filterEvents(publishedEvents, {
      campus,
      clubId,
      tab,
    });
  }, [campus, clubId, publishedEvents, tab]);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <h1 className="font-[family-name:var(--font-jakarta)] text-[28px] font-bold leading-tight text-[var(--campus-dark)] sm:text-[40px]">
            Campus Events &amp; Workshops
          </h1>
          <p className="mt-2 text-[15px] text-[var(--campus-text-muted)]">
            Showing {tab} events for{" "}
            <strong className="text-[var(--campus-dark)]">
              {activeMeta.label}
            </strong>
            . Approved Phase 2 club submissions automatically publish here.
          </p>
        </div>

        {/* Helpful recovery demo toggle to verify error state without raw 500s */}
        <button
          type="button"
          onClick={() => setSimulatedError((prev) => !prev)}
          className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-md border border-[var(--campus-border)] bg-[var(--campus-surface)] px-3 py-2 text-xs font-semibold text-[var(--campus-text-muted)] hover:bg-[var(--campus-secondary)]"
        >
          {simulatedError ? "Exit Error Preview" : "Preview API Error Recovery"}
        </button>
      </header>

      {/* Filter Controls */}
      <div className="mt-7 flex flex-col gap-4 rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label="Event timeframe" className="flex gap-2">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "upcoming"}
            onClick={() => setTab("upcoming")}
            className={`min-h-[44px] rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
              tab === "upcoming"
                ? "bg-[var(--campus-primary)] text-white"
                : "border border-[var(--campus-border)] bg-[var(--campus-bg)] text-[var(--campus-dark)]"
            }`}
          >
            Upcoming Events
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "past"}
            onClick={() => setTab("past")}
            className={`min-h-[44px] rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
              tab === "past"
                ? "bg-[var(--campus-primary)] text-white"
                : "border border-[var(--campus-border)] bg-[var(--campus-bg)] text-[var(--campus-dark)]"
            }`}
          >
            Past Events
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label
            htmlFor="events-club-filter"
            className="text-xs font-semibold uppercase tracking-wider text-[var(--campus-text-muted)]"
          >
            Club
          </label>
          <select
            id="events-club-filter"
            value={clubId}
            onChange={(e) => setClubId(e.target.value)}
            className="min-h-[44px] rounded-md border border-[var(--campus-border)] bg-[var(--campus-bg)] px-3 py-2 text-sm text-[var(--campus-dark)]"
          >
            <option value="all">All Clubs ({clubOptions.length})</option>
            {clubOptions.map((club) => (
              <option key={club.id} value={club.id}>
                {club.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Error Recovery State (PRD §8.2) */}
      {simulatedError ? (
        <div
          role="alert"
          className="mt-8 rounded-lg border border-[var(--status-error-border)] bg-[var(--status-error-bg)] p-6"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle
              className="mt-0.5 h-5 w-5 shrink-0 text-[var(--status-error-fg)]"
              aria-hidden="true"
            />
            <div>
              <h2 className="font-[family-name:var(--font-jakarta)] text-lg font-bold text-[var(--status-error-fg)]">
                Couldn&apos;t load events right now — please try again.
              </h2>
              <p className="mt-1 text-sm text-[var(--status-error-fg)]">
                Your selected campus filter ({activeMeta.label}) has been
                preserved. Retry fetching the schedule below.
              </p>
              <button
                type="button"
                onClick={() => setSimulatedError(false)}
                className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--status-error-fg)] px-4 py-2 text-sm font-semibold text-white"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                <span>Retry</span>
              </button>
            </div>
          </div>
        </div>
      ) : events.length === 0 ? (
        /* Empty State with Recovery CTAs (PRD §4.3 & §8.2) */
        <div className="mt-8 rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-8">
          <h2 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-[var(--campus-dark)]">
            No {tab} events match this filter
          </h2>
          <p className="mt-2 text-sm text-[var(--campus-text-muted)]">
            Try viewing all 4 campuses, switching to past events, or clearing the
            club filter.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                setCampus("all");
                setClubId("all");
              }}
              className="min-h-[44px] rounded-md bg-[var(--campus-primary)] px-4 py-2 text-sm font-semibold text-white"
            >
              View all 4 campuses
            </button>
            <button
              type="button"
              onClick={() => setTab(tab === "upcoming" ? "past" : "upcoming")}
              className="min-h-[44px] rounded-md border border-[var(--campus-border)] bg-[var(--campus-bg)] px-4 py-2 text-sm font-semibold text-[var(--campus-dark)]"
            >
              {tab === "upcoming" ? "Browse past events" : "Browse upcoming events"}
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((evt) => (
            <article
              key={evt.id}
              className="flex flex-col overflow-hidden rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)]"
            >
              <img
                src={evt.coverImage}
                alt={evt.coverAlt}
                width={480}
                height={280}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <CampusBadge campus={evt.campus} />
                  <span className="text-xs font-semibold text-[var(--campus-text-muted)]">
                    {evt.category}
                  </span>
                </div>

                <h2 className="mt-3 font-[family-name:var(--font-jakarta)] text-lg font-bold text-[var(--campus-dark)]">
                  <Link
                    href={buildCampusHref(`/events/${evt.slug}`)}
                    className="hover:underline"
                  >
                    {evt.title}
                  </Link>
                </h2>

                <dl className="mt-2 space-y-1 text-xs text-[var(--campus-text-muted)]">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <dd>
                      {evt.dateISO} · {evt.timeIST}
                    </dd>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <dd>{evt.venue}</dd>
                  </div>
                </dl>

                <p className="mt-3 flex-1 text-sm text-[var(--campus-text-muted)]">
                  {evt.description}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--campus-border-subtle)] pt-3">
                  <span className="text-xs font-semibold text-[var(--campus-dark)]">
                    {evt.clubName}
                  </span>
                  <div className="flex items-center gap-2">
                    <Link
                      href={buildCampusHref(`/events/${evt.slug}`)}
                      className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--campus-border)] px-3 py-1.5 text-xs font-semibold text-[var(--campus-dark)] hover:bg-[var(--campus-bg)]"
                    >
                      {tab === "upcoming" ? "View Details" : "Recap & Gallery"}
                    </Link>
                    {tab === "upcoming" && evt.rsvpUrl && (
                      <a
                        href={evt.rsvpUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center rounded-md bg-[var(--campus-primary)] px-3 py-1.5 text-xs font-semibold text-white"
                      >
                        RSVP
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
