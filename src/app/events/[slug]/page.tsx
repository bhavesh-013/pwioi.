"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Calendar, ExternalLink, MapPin, Users } from "lucide-react";
import { useCampus } from "@/components/CampusProvider";
import { usePhase2Store } from "@/components/Phase2StoreProvider";
import { CampusBadge } from "@/components/CampusBadge";
import { getEventBySlug } from "@/services/pwioiService";

export default function EventDetailPage() {
  const params = useParams<{ slug: string }>();
  const { buildCampusHref } = useCampus();
  const { publishedEvents, publishedGallery } = usePhase2Store();

  const event = getEventBySlug(params.slug, publishedEvents);

  if (!event) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6">
        <div className="rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-8">
          <h1 className="font-[family-name:var(--font-jakarta)] text-2xl font-bold text-[var(--campus-dark)]">
            Event not found
          </h1>
          <p className="mt-2 text-sm text-[var(--campus-text-muted)]">
            This event link may be outdated or unpublished.
          </p>
          <Link
            href={buildCampusHref("/events")}
            className="mt-4 inline-flex min-h-[44px] items-center rounded-md bg-[var(--campus-primary)] px-4 py-2 text-sm font-semibold text-white"
          >
            Back to Events
          </Link>
        </div>
      </div>
    );
  }

  const eventPhotos = publishedGallery.filter((g) => g.eventId === event.id);
  const isUpcoming = event.dateISO >= "2026-12-30";

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
      <Link
        href={buildCampusHref("/events")}
        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--campus-primary)] underline underline-offset-4"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Events</span>
      </Link>

      <article className="mt-5 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <CampusBadge campus={event.campus} />
            <span className="rounded border border-[var(--campus-border)] bg-[var(--campus-surface)] px-2.5 py-0.5 text-xs font-semibold text-[var(--campus-dark)]">
              {event.category}
            </span>
          </div>

          <h1 className="mt-3 font-[family-name:var(--font-jakarta)] text-[28px] font-bold leading-tight text-[var(--campus-dark)] sm:text-[38px]">
            {event.title}
          </h1>

          <dl className="mt-5 grid gap-3 rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-5 text-sm sm:grid-cols-2">
            <div className="flex items-start gap-2">
              <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[var(--campus-primary)]" aria-hidden="true" />
              <div>
                <dt className="text-xs font-semibold uppercase text-[var(--campus-text-muted)]">
                  Date &amp; Time
                </dt>
                <dd className="font-medium text-[var(--campus-dark)]">
                  {event.dateISO} · {event.timeIST}
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--campus-primary)]" aria-hidden="true" />
              <div>
                <dt className="text-xs font-semibold uppercase text-[var(--campus-text-muted)]">
                  Venue
                </dt>
                <dd className="font-medium text-[var(--campus-dark)]">
                  {event.venue}
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Users className="mt-0.5 h-4 w-4 shrink-0 text-[var(--campus-primary)]" aria-hidden="true" />
              <div>
                <dt className="text-xs font-semibold uppercase text-[var(--campus-text-muted)]">
                  Hosted By
                </dt>
                <dd className="font-medium text-[var(--campus-dark)]">
                  {event.clubName}
                </dd>
              </div>
            </div>
            {event.attendeeCount && (
              <div>
                <dt className="text-xs font-semibold uppercase text-[var(--campus-text-muted)]">
                  Verified Attendance
                </dt>
                <dd className="font-medium text-[var(--campus-dark)]">
                  {event.attendeeCount} participants
                </dd>
              </div>
            )}
          </dl>

          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[var(--campus-text)]">
            <h2 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-[var(--campus-dark)]">
              Overview
            </h2>
            <p>{event.description}</p>
            {event.recapSummary && (
              <div className="rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-4">
                <h3 className="font-[family-name:var(--font-jakarta)] text-base font-bold text-[var(--campus-dark)]">
                  Verified Event Recap
                </h3>
                <p className="mt-1 text-sm text-[var(--campus-text-muted)]">
                  {event.recapSummary}
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {isUpcoming && event.rsvpUrl && (
              <a
                href={event.rsvpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--campus-primary)] px-5 py-2.5 text-sm font-semibold text-white"
              >
                <span>RSVP for Event</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            <Link
              href={buildCampusHref("/gallery", event.campus)}
              className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--campus-border)] bg-[var(--campus-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--campus-dark)]"
            >
              Browse Campus Gallery
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <img
            src={event.coverImage}
            alt={event.coverAlt}
            width={640}
            height={420}
            className="aspect-[4/3] w-full rounded-lg border border-[var(--campus-border)] object-cover"
          />
        </div>
      </article>

      {eventPhotos.length > 0 && (
        <section className="mt-12 border-t border-[var(--campus-border-subtle)] pt-8">
          <h2 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-[var(--campus-dark)]">
            Recap Photographs ({eventPhotos.length})
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {eventPhotos.map((photo) => (
              <figure
                key={photo.id}
                className="overflow-hidden rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)]"
              >
                <img
                  src={photo.imageUrl}
                  alt={photo.alt}
                  width={480}
                  height={320}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <figcaption className="p-3 text-xs text-[var(--campus-text-muted)]">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
