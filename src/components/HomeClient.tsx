"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Calendar, MapPin } from "lucide-react";
import {
  CAMPUSES,
  SITE_CONFIG,
  getCampusMeta,
  type CityCampusId,
} from "@/config/site";
import { useCampus } from "@/components/CampusProvider";
import { usePhase2Store } from "@/components/Phase2StoreProvider";
import { LeadershipMentorsSection } from "@/components/LeadershipMentorsSection";
import {
  filterEvents,
  formatCampusDisplay,
  getConsentedStudents,
  getLeadershipAndMentors,
  getPlacementStats,
} from "@/services/pwioiService";

function formatEventMonthDay(dateISO: string): { month: string; day: string } {
  const parts = dateISO.split("-");
  const months = [
    "JAN",
    "FEB",
    "MAR",
    "APR",
    "MAY",
    "JUN",
    "JUL",
    "AUG",
    "SEP",
    "OCT",
    "NOV",
    "DEC",
  ];
  const mIdx = Math.max(0, Math.min(11, Number(parts[1] ?? "1") - 1));
  return {
    month: months[mIdx] ?? "JAN",
    day: parts[2] ?? "01",
  };
}

export function HomeClient() {
  const { campus, setCampus, buildCampusHref } = useCampus();
  const { publishedEvents, clubs } = usePhase2Store();

  const activeMeta = getCampusMeta(campus);
  const cityCampuses = CAMPUSES.filter((c) => c.id !== "all");

  const heroPrimaryPhoto =
    activeMeta.heroImage ??
    "https://ik.imagekit.io/s0kb1s3cx3/PWIOI/120A6698-min.JPG?updatedAt=1749630544169";
  const heroPrimaryAlt =
    activeMeta.heroAlt ??
    "PWIOI students collaborating on software and product prototypes";

  const wideShowcasePhoto =
    campus === "noida"
      ? "https://ik.imagekit.io/s0kb1s3cx3/PWIOI/DSC00533-min.JPG?updatedAt=1749622040941"
      : campus === "pune"
      ? "https://ik.imagekit.io/s0kb1s3cx3/PWIOI/DSC02233-min.JPG?updatedAt=1749621736076"
      : campus === "lucknow"
      ? "https://ik.imagekit.io/s0kb1s3cx3/PWIOI/121A9045-min.JPG?updatedAt=1749622044927"
      : "https://ik.imagekit.io/s0kb1s3cx3/PWIOI/120A8943-min.JPG?updatedAt=1749622044232";

  const wideShowcaseCaption =
    campus === "noida"
      ? "PWIOI Noida student cohorts analyzing consumer & product case studies."
      : campus === "pune"
      ? "PWIOI Pune engineering & design teams critiquing live builds."
      : campus === "lucknow"
      ? "PWIOI Lucknow student clubs during inter-batch community tournaments."
      : "Student founders presenting live MVPs on stage during PWIOI Rise Yashotsav.";

  const upcomingEvents = filterEvents(publishedEvents, {
    campus,
    tab: "upcoming",
  }).slice(0, 4);

  const visibleClubs = (
    campus === "all" ? clubs : clubs.filter((c) => c.campus === campus)
  ).slice(0, 4);

  const placementStats = getPlacementStats();
  const featuredStudents = getConsentedStudents({ campus }).slice(0, 3);
  const { mentors } = getLeadershipAndMentors();

  return (
    <div>
      {/* 1. Expressive Asymmetric Editorial Hero */}
      <section className="campus-paper-surface editorial-grid-bg relative border-b border-[var(--campus-border)] bg-[var(--campus-surface)]">
        <div className="relative mx-auto max-w-[1280px] px-4 pt-8 pb-14 sm:px-6 lg:pt-12 lg:pb-16">
          {/* Editorial Index Hairline */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--campus-border)] pb-4">
            <p className="type-caption flex items-center gap-2 font-semibold uppercase tracking-widest text-[var(--campus-primary)]">
              <span
                className="inline-block h-2 w-2 bg-[var(--campus-primary)]"
                aria-hidden="true"
              />
              <span>
                {campus === "all"
                  ? "PW Institute of Innovation · Bengaluru · Noida · Pune · Lucknow"
                  : `PWIOI ${activeMeta.label} · ${activeMeta.cityState}`}
              </span>
            </p>
            <span className="type-caption font-medium text-[var(--campus-text)]">
              School of Technology &amp; School of Management
            </span>
          </div>

          <div className="mt-8 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left 7 cols: Expressive Typography & Intentional Negative Space */}
            <div className="animate-editorial-in lg:col-span-7">
              <h1 className="type-hero text-[var(--campus-dark)]">
                Ideas into Impact.
              </h1>

              <p className="mt-5 max-w-xl text-[17px] leading-[1.65] text-[var(--campus-text)] sm:text-[18px]">
                Explore the people, learning and opportunities that define the
                PWIOI experience.
              </p>

              <p className="mt-3 max-w-xl text-[15px] text-[var(--campus-text)]">
                {campus === "all"
                  ? "One student-powered platform uniting four campuses—with clear semester-by-semester curricula, active student clubs, and verified outcomes."
                  : activeMeta.tagline}
              </p>

              {/* Primary Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href={buildCampusHref("/campuses")}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[6px] bg-[var(--campus-primary)] px-5 py-2.5 text-[15px] font-semibold text-white transition-colors hover:bg-[var(--campus-primary-hover)]"
                >
                  <span>Explore Campuses</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href={buildCampusHref("/academics")}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[6px] border border-[var(--campus-primary)] bg-[var(--campus-surface)] px-5 py-2.5 text-[15px] font-semibold text-[var(--campus-dark)] transition-colors hover:bg-[var(--campus-secondary)]"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>View Curriculum</span>
                </Link>
              </div>

              {/* Architectural Callout Strip */}
              <div className="mt-12 grid grid-cols-1 gap-4 border-t border-[var(--campus-border)] pt-6 sm:grid-cols-3">
                <div>
                  <p className="type-caption font-semibold uppercase tracking-wider text-[var(--campus-primary)]">
                    Active View
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-heading)] text-base font-semibold text-[var(--campus-dark)]">
                    {activeMeta.label}
                  </p>
                </div>
                <div>
                  <p className="type-caption font-semibold uppercase tracking-wider text-[var(--campus-primary)]">
                    Programs
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-heading)] text-base font-semibold text-[var(--campus-dark)]">
                    4-Yr SOT &amp; SOM
                  </p>
                </div>
                <div>
                  <p className="type-caption font-semibold uppercase tracking-wider text-[var(--campus-primary)]">
                    Student Showcase
                  </p>
                  <p className="mt-1">
                    <Link
                      href={buildCampusHref(SITE_CONFIG.showcasePath)}
                      className="inline-flex items-center gap-1 font-[family-name:var(--font-heading)] text-base font-semibold text-[var(--campus-dark)] underline decoration-[var(--campus-primary)] underline-offset-4 hover:text-[var(--campus-primary)]"
                    >
                      <span>{SITE_CONFIG.showcaseLabel}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </p>
                </div>
              </div>
            </div>

            {/* Right 5 cols: Editorial Framed Student Collaboration Photography */}
            <div className="lg:col-span-5">
              <div className="relative border border-[var(--campus-border)] bg-[var(--campus-bg)] p-2">
                {/* Geometric corner marks */}
                <span
                  aria-hidden="true"
                  className="absolute -left-1.5 -top-1.5 h-3 w-3 border-l-2 border-t-2 border-[var(--campus-primary)]"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1.5 -right-1.5 h-3 w-3 border-b-2 border-r-2 border-[var(--campus-primary)]"
                />
                <figure>
                  <div className="overflow-hidden rounded-[4px]">
                    <img
                      src={heroPrimaryPhoto}
                      alt={heroPrimaryAlt}
                      width={760}
                      height={840}
                      className="aspect-[4/4.3] w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                    />
                  </div>
                  <figcaption className="flex items-start justify-between gap-3 px-2 pt-3 pb-1">
                    <span className="type-caption text-[var(--campus-text)]">
                      {heroPrimaryAlt}
                    </span>
                    <Link
                      href={buildCampusHref("/campus-life")}
                      className="inline-flex min-h-[44px] shrink-0 items-center gap-1 text-[13px] font-semibold text-[var(--campus-primary)] underline underline-offset-4"
                    >
                      <span>Campus Life</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Authentic Wide Campus Photography Band */}
      <section aria-label="Student life showcase" className="bg-[var(--campus-bg)] py-10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <figure className="overflow-hidden rounded-[6px] border border-[var(--campus-border)] bg-[var(--campus-surface)]">
            <div className="overflow-hidden">
              <img
                src={wideShowcasePhoto}
                alt={wideShowcaseCaption}
                width={1280}
                height={540}
                className="aspect-[16/9] w-full object-cover sm:aspect-[21/9]"
              />
            </div>
            <figcaption className="flex flex-col gap-2 border-t border-[var(--campus-border)] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-[14px] font-medium text-[var(--campus-dark)]">
                {wideShowcaseCaption}
              </span>
              <Link
                href={buildCampusHref("/gallery")}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-[14px] font-semibold text-[var(--campus-primary)] underline underline-offset-4 hover:text-[var(--campus-dark)]"
              >
                <span>Open full campus gallery</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 3. Institutional Navy Statistics Strip (High Contrast Alternating Band) */}
      <section
        aria-label="Verified institutional snapshot"
        className="border-y border-white/10 bg-[var(--campus-contrast-bg)] text-white transition-colors duration-200"
      >
        <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
          <dl className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-0 md:divide-x md:divide-white/15">
            <div className="md:pr-6">
              <dt className="text-[13px] font-medium uppercase tracking-wider text-white/75">
                Enrolled Students
              </dt>
              <dd className="mt-1.5 font-[family-name:var(--font-heading)] text-3xl font-semibold text-white sm:text-4xl">
                820
              </dd>
              <p className="mt-1 text-[13px] text-white/75">
                754 SOT · 66 SOM
              </p>
            </div>
            <div className="md:px-6">
              <dt className="text-[13px] font-medium uppercase tracking-wider text-white/75">
                Connected Campuses
              </dt>
              <dd className="mt-1.5 font-[family-name:var(--font-heading)] text-3xl font-semibold text-white sm:text-4xl">
                04
              </dd>
              <p className="mt-1 text-[13px] text-white/75">
                Bengaluru, Noida, Pune, Lucknow
              </p>
            </div>
            <div className="md:px-6">
              <dt className="text-[13px] font-medium uppercase tracking-wider text-white/75">
                Active Clubs
              </dt>
              <dd className="mt-1.5 font-[family-name:var(--font-heading)] text-3xl font-semibold text-white sm:text-4xl">
                28
              </dd>
              <p className="mt-1 text-[13px] text-white/75">
                7 student clubs per city
              </p>
            </div>
            <div className="md:pl-6">
              <dt className="text-[13px] font-medium uppercase tracking-wider text-white/75">
                Verified Mentors
              </dt>
              <dd className="mt-1.5 font-[family-name:var(--font-heading)] text-3xl font-semibold text-white sm:text-4xl">
                24
              </dd>
              <p className="mt-1 text-[13px] text-white/75">
                Industry &amp; academic leaders
              </p>
            </div>
          </dl>
        </div>
      </section>

      {/* 4. 01 — Four Campus Discovery Sections (Equal Importance + Per-City Colour Identity) */}
      <section aria-labelledby="campuses-heading" className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="flex flex-col gap-4 border-b border-[var(--campus-border)] pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="type-caption font-semibold uppercase tracking-widest text-[var(--campus-primary)]">
                01 · Campus Network
              </p>
              <h2
                id="campuses-heading"
                className="type-section mt-1.5 text-[var(--campus-dark)]"
              >
                Four Cities. Distinct Campus Identities.
              </h2>
              <p className="mt-2 max-w-2xl text-[16px] text-[var(--campus-text)]">
                Switch into any city to adopt its colour identity and filter
                events, clubs, and student work across the entire site.
              </p>
            </div>
            <Link
              href={buildCampusHref("/campuses")}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-[15px] font-semibold text-[var(--campus-primary)] underline underline-offset-4 hover:text-[var(--campus-dark)]"
            >
              <span>Compare all 4 campuses</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cityCampuses.map((c) => {
              const isSelected = campus === c.id;
              return (
                <article
                  key={c.id}
                  style={{ borderTopColor: c.accentHex }}
                  className={`flex flex-col overflow-hidden rounded-[6px] border border-t-4 bg-[var(--campus-surface)] transition-colors ${
                    isSelected
                      ? "border-[var(--campus-primary)] ring-2 ring-[var(--campus-primary)]/20"
                      : "border-[var(--campus-border)]"
                  }`}
                >
                  <div
                    style={{
                      backgroundColor: c.tintHex,
                      color: c.darkHex,
                    }}
                    className="flex items-center justify-between border-b border-[var(--campus-border-subtle)] px-4 py-2.5 text-[12px] font-semibold"
                  >
                    <span>{c.themeName}</span>
                    <span>{c.clubCount} Clubs</span>
                  </div>

                  <div className="overflow-hidden">
                    <img
                      src={c.heroImage}
                      alt={c.heroAlt ?? `PWIOI ${c.label}`}
                      width={480}
                      height={300}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="type-card text-[var(--campus-dark)]">
                        {c.label}
                      </h3>
                      <span className="type-caption font-medium text-[var(--campus-text)]">
                        {c.studentCountLabel}
                      </span>
                    </div>
                    <p className="mt-2 flex-1 text-[14px] leading-relaxed text-[var(--campus-text)]">
                      {c.tagline}
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--campus-border-subtle)] pt-3">
                      <button
                        type="button"
                        onClick={() => setCampus(c.id as CityCampusId)}
                        className={`inline-flex min-h-[44px] items-center justify-center rounded-[4px] px-3 py-2 text-[13px] font-semibold transition-colors ${
                          isSelected
                            ? "bg-[var(--campus-primary)] text-white"
                            : "border border-[var(--campus-border)] bg-[var(--campus-bg)] text-[var(--campus-dark)] hover:bg-[var(--campus-secondary)]"
                        }`}
                      >
                        {isSelected ? "Active View" : `Select ${c.label}`}
                      </button>

                      <Link
                        href={`/campuses/${c.id}?campus=${c.id}`}
                        className="inline-flex min-h-[44px] items-center gap-1 px-2 text-[13px] font-semibold text-[var(--campus-primary)] underline underline-offset-4 hover:text-[var(--campus-dark)]"
                      >
                        <span>Guide</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. 02 — Structured Upcoming Events (Ruled Editorial Agenda List) */}
      <section
        aria-labelledby="events-heading"
        className="border-t border-[var(--campus-border)] bg-[var(--campus-surface)] py-16 lg:py-20"
      >
        <div className="mx-auto grid max-w-[1280px] gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="type-caption font-semibold uppercase tracking-widest text-[var(--campus-primary)]">
              02 · Campus Calendar
            </p>
            <h2
              id="events-heading"
              className="type-section mt-1.5 text-[var(--campus-dark)]"
            >
              Upcoming Campus Events
            </h2>
            <p className="mt-3 text-[16px] text-[var(--campus-text)]">
              Workshops, engineering sprints, and parent open houses filtered
              for{" "}
              <strong className="font-semibold text-[var(--campus-dark)]">
                {activeMeta.label}
              </strong>
              .
            </p>
            <div className="mt-6">
              <Link
                href={buildCampusHref("/events")}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-[var(--campus-primary)] underline underline-offset-4 hover:text-[var(--campus-dark)]"
              >
                <span>Browse full event schedule</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            {upcomingEvents.length === 0 ? (
              <div className="rounded-[6px] border border-[var(--campus-border)] bg-[var(--campus-bg)] p-6">
                <p className="font-semibold text-[var(--campus-dark)]">
                  No upcoming events scheduled for {activeMeta.label} right now.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setCampus("all")}
                    className="min-h-[44px] rounded-[6px] bg-[var(--campus-primary)] px-4 py-2 text-[14px] font-semibold text-white"
                  >
                    View all 4 campuses
                  </button>
                  <Link
                    href={buildCampusHref("/events")}
                    className="inline-flex min-h-[44px] items-center rounded-[6px] border border-[var(--campus-border)] bg-[var(--campus-surface)] px-4 py-2 text-[14px] font-semibold text-[var(--campus-dark)]"
                  >
                    Browse past events
                  </Link>
                </div>
              </div>
            ) : (
              <ul className="divide-y divide-[var(--campus-border)] border-y border-[var(--campus-border)]">
                {upcomingEvents.map((evt) => {
                  const { month, day } = formatEventMonthDay(evt.dateISO);
                  return (
                    <li
                      key={evt.id}
                      className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex w-14 shrink-0 flex-col items-center rounded-[4px] border border-[var(--campus-border)] bg-[var(--campus-bg)] py-2 text-center">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--campus-primary)]">
                            {month}
                          </span>
                          <span className="font-[family-name:var(--font-heading)] text-xl font-semibold leading-tight text-[var(--campus-dark)]">
                            {day}
                          </span>
                        </div>

                        <img
                          src={evt.coverImage}
                          alt={evt.coverAlt}
                          width={112}
                          height={76}
                          loading="lazy"
                          className="hidden h-18 w-28 shrink-0 rounded-[4px] border border-[var(--campus-border)] object-cover sm:block"
                        />

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-[12px] font-semibold text-[var(--campus-primary)]">
                            <span>{formatCampusDisplay(evt.campus)}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-[var(--campus-text)]">
                              {evt.category}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="text-[var(--campus-text)]">
                              {evt.clubName}
                            </span>
                          </div>
                          <h3 className="type-card mt-1 text-[var(--campus-dark)]">
                            <Link
                              href={buildCampusHref(`/events/${evt.slug}`)}
                              className="hover:underline"
                            >
                              {evt.title}
                            </Link>
                          </h3>
                          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[var(--campus-text)]">
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                              {evt.timeIST}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                              {evt.venue}
                            </span>
                          </p>
                        </div>
                      </div>

                      <Link
                        href={buildCampusHref(`/events/${evt.slug}`)}
                        className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 self-start rounded-[4px] border border-[var(--campus-border)] bg-[var(--campus-bg)] px-3.5 py-2 text-[14px] font-semibold text-[var(--campus-dark)] transition-colors hover:bg-[var(--campus-secondary)] sm:self-center"
                      >
                        <span>Details &amp; RSVP</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* 6. 03 — Academic Journey Overview (Split Editorial Column Layout) */}
      <section aria-labelledby="academics-overview-heading" className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="flex flex-col gap-4 border-b border-[var(--campus-border)] pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="type-caption font-semibold uppercase tracking-widest text-[var(--campus-primary)]">
                03 · Academics
              </p>
              <h2
                id="academics-overview-heading"
                className="type-section mt-1.5 text-[var(--campus-dark)]"
              >
                Year-by-Year Academic Progression
              </h2>
              <p className="mt-2 max-w-2xl text-[16px] text-[var(--campus-text)]">
                Clear semester breakdowns explaining what is taught, why it
                matters for careers, and the mentors leading each subject.
              </p>
            </div>
            <Link
              href={buildCampusHref("/academics")}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-[15px] font-semibold text-[var(--campus-primary)] underline underline-offset-4 hover:text-[var(--campus-dark)]"
            >
              <span>Open interactive curriculum</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid divide-y divide-[var(--campus-border)] rounded-[6px] border border-[var(--campus-border)] bg-[var(--campus-surface)] md:grid-cols-2 md:divide-x md:divide-y-0">
            <div className="p-6 sm:p-8">
              <p className="type-caption font-semibold uppercase tracking-wider text-[var(--campus-primary)]">
                4-Year Undergraduate Program · 754 Students
              </p>
              <h3 className="type-card mt-2 text-[var(--campus-dark)]">
                School of Technology (SOT)
              </h3>
              <p className="mt-2.5 text-[15px] text-[var(--campus-text)]">
                Moves deliberately from structured C++/Python and accessible web
                craft in Year 1 to production APIs, applied ML, and cloud
                residency across Years 2–4.
              </p>
              <ol className="mt-5 space-y-2.5 border-t border-[var(--campus-border-subtle)] pt-4 text-[14px] text-[var(--campus-dark)]">
                <li>
                  <strong className="font-semibold text-[var(--campus-primary)]">
                    Year 01:
                  </strong>{" "}
                  Programming Logic, Data Structures &amp; Frontend Craft
                </li>
                <li>
                  <strong className="font-semibold text-[var(--campus-primary)]">
                    Year 02:
                  </strong>{" "}
                  Backend APIs, SQL Modeling &amp; Applied Machine Learning
                </li>
                <li>
                  <strong className="font-semibold text-[var(--campus-primary)]">
                    Year 03–04:
                  </strong>{" "}
                  Cloud Infrastructure, Capstones &amp; Industry Residency
                </li>
              </ol>
              <div className="mt-6">
                <Link
                  href="/academics?school=SOT"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-[var(--campus-primary)] underline underline-offset-4 hover:text-[var(--campus-dark)]"
                >
                  <span>Explore SOT Semesters 1–8</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <p className="type-caption font-semibold uppercase tracking-wider text-[var(--campus-primary)]">
                Management &amp; Venture Track · 66 Students
              </p>
              <h3 className="type-card mt-2 text-[var(--campus-dark)]">
                School of Management (SOM)
              </h3>
              <p className="mt-2.5 text-[15px] text-[var(--campus-text)]">
                Pairs quantitative economics, spreadsheet modeling, and SQL
                product analytics with real-world consumer studies and venture
                execution.
              </p>
              <ol className="mt-5 space-y-2.5 border-t border-[var(--campus-border-subtle)] pt-4 text-[14px] text-[var(--campus-dark)]">
                <li>
                  <strong className="font-semibold text-[var(--campus-primary)]">
                    Year 01:
                  </strong>{" "}
                  Unit Economics, Accounting &amp; Field Market Research
                </li>
                <li>
                  <strong className="font-semibold text-[var(--campus-primary)]">
                    Year 02:
                  </strong>{" "}
                  Product PRDs, SQL Funnel Analytics &amp; GTM Strategy
                </li>
                <li>
                  <strong className="font-semibold text-[var(--campus-primary)]">
                    Year 03–04:
                  </strong>{" "}
                  Venture Finance, Strategy &amp; Corporate Internships
                </li>
              </ol>
              <div className="mt-6">
                <Link
                  href="/academics?school=SOM"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-[var(--campus-primary)] underline underline-offset-4 hover:text-[var(--campus-dark)]"
                >
                  <span>Explore SOM Semesters 1–8</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. 04 — Verified Student Achievements & Placement Highlights (Contrast Band) */}
      <section
        aria-labelledby="rockstars-snapshot-heading"
        className="border-y border-white/10 bg-[var(--campus-contrast-bg)] py-16 text-white transition-colors duration-200 lg:py-20"
      >
        <div className="mx-auto grid max-w-[1280px] gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="type-caption font-semibold uppercase tracking-widest text-white/75">
              04 · Student Outcomes
            </p>
            <h2
              id="rockstars-snapshot-heading"
              className="type-section mt-1.5 text-white"
            >
              {SITE_CONFIG.showcaseLabel} &amp; Verified Placements
            </h2>
            <p className="mt-3 text-[16px] text-white/80">
              Consented student profiles, internships, and early placements
              across SOT and SOM. Individual salary figures remain private by
              institutional policy.
            </p>

            <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-white/15 pt-6">
              <div>
                <dt className="text-[12px] uppercase tracking-wider text-white/70">
                  Full-Time Placed
                </dt>
                <dd className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-semibold text-white">
                  {placementStats.fullTimePlaced}
                </dd>
              </div>
              <div>
                <dt className="text-[12px] uppercase tracking-wider text-white/70">
                  Active Internships
                </dt>
                <dd className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-semibold text-white">
                  {placementStats.activeInternships}
                </dd>
              </div>
              <div>
                <dt className="text-[12px] uppercase tracking-wider text-white/70">
                  Ready to Hire
                </dt>
                <dd className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-semibold text-white">
                  {placementStats.readyToHire}
                </dd>
              </div>
              <div>
                <dt className="text-[12px] uppercase tracking-wider text-white/70">
                  Hiring Partners
                </dt>
                <dd className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-semibold text-white">
                  {placementStats.hiringPartnersCount}+
                </dd>
              </div>
            </dl>

            <div className="mt-7">
              <Link
                href={buildCampusHref(SITE_CONFIG.showcasePath)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[6px] bg-white px-5 py-2.5 text-[15px] font-semibold text-[var(--campus-dark)] transition-colors hover:bg-[var(--campus-secondary)]"
              >
                <span>Open {SITE_CONFIG.showcaseLabel} &amp; Reports</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ul className="divide-y divide-white/15 border-y border-white/15">
              {featuredStudents.map((stu) => (
                <li
                  key={stu.id}
                  className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={stu.photoUrl}
                      alt={`${stu.name}, ${stu.school} ${stu.batch}`}
                      width={64}
                      height={64}
                      loading="lazy"
                      className="h-16 w-16 shrink-0 rounded-[4px] border border-white/20 object-cover object-top"
                    />
                    <div>
                      <p className="text-[12px] font-medium text-white/75">
                        {formatCampusDisplay(stu.campus)} · {stu.school} ·{" "}
                        {stu.batch}
                      </p>
                      <h3 className="type-card mt-0.5 text-white">{stu.name}</h3>
                      <p className="mt-0.5 text-[14px] text-white/85">
                        {stu.company
                          ? `${stu.role} · ${stu.company}`
                          : stu.status}
                      </p>
                    </div>
                  </div>
                  <span className="self-start rounded-[4px] border border-white/25 px-2.5 py-1 text-[12px] font-semibold text-white sm:self-center">
                    {stu.status}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[13px] text-white/70">
              Reports updated: {placementStats.lastUpdated}
            </p>
          </div>
        </div>
      </section>

      {/* 8. 05 — Campus Life & Club Activities (Asymmetric Split Showcase) */}
      <section aria-labelledby="clubs-snapshot-heading" className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] items-start gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <figure className="overflow-hidden rounded-[6px] border border-[var(--campus-border)] bg-[var(--campus-surface)]">
              <img
                src="https://ik.imagekit.io/s0kb1s3cx3/PWIOI/120A8707-min.JPG?updatedAt=1749622041102"
                alt="Students reviewing system architecture and club projects together"
                width={640}
                height={440}
                loading="lazy"
                className="aspect-[16/11] w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--campus-border)] px-4 py-3 text-[13px] text-[var(--campus-text)]">
                <span>
                  Peer-led engineering sprints, E-Cell pitch clinics, and sports
                  leagues across 4 campuses.
                </span>
                <Link
                  href={buildCampusHref("/campus-life")}
                  className="font-semibold text-[var(--campus-primary)] underline underline-offset-4"
                >
                  Campus Life →
                </Link>
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-6">
            <p className="type-caption font-semibold uppercase tracking-widest text-[var(--campus-primary)]">
              05 · Student Communities
            </p>
            <h2
              id="clubs-snapshot-heading"
              className="type-section mt-1.5 text-[var(--campus-dark)]"
            >
              Student-Led Clubs &amp; Activities
            </h2>
            <p className="mt-2 text-[16px] text-[var(--campus-text)]">
              Active chapters in {activeMeta.label} running weekly coding drills,
              hardware builds, founder clinics, and inter-campus tournaments.
            </p>

            <ul className="mt-6 divide-y divide-[var(--campus-border)] border-y border-[var(--campus-border)]">
              {visibleClubs.map((club) => (
                <li
                  key={club.id}
                  className="flex items-center justify-between gap-4 py-4"
                >
                  <div className="min-w-0">
                    <p className="text-[12px] font-semibold text-[var(--campus-primary)]">
                      {formatCampusDisplay(club.campus)} · {club.category}
                    </p>
                    <h3 className="mt-0.5 font-[family-name:var(--font-heading)] text-lg font-semibold text-[var(--campus-dark)]">
                      <Link
                        href={buildCampusHref(`/clubs/${club.slug}`)}
                        className="hover:underline"
                      >
                        {club.name}
                      </Link>
                    </h3>
                    <p className="text-[13px] text-[var(--campus-text)]">
                      Led by {club.presidentName} ({club.presidentBatch}) ·{" "}
                      {club.semesterPoints} semester pts
                    </p>
                  </div>
                  <Link
                    href={buildCampusHref(`/clubs/${club.slug}`)}
                    aria-label={`Explore ${club.name}`}
                    className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-[4px] border border-[var(--campus-border)] bg-[var(--campus-surface)] text-[var(--campus-dark)] hover:bg-[var(--campus-secondary)]"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-5">
              <Link
                href={buildCampusHref("/clubs")}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-[var(--campus-primary)] underline underline-offset-4 hover:text-[var(--campus-dark)]"
              >
                <span>Browse all clubs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={buildCampusHref("/leaderboard")}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-[var(--campus-dark)] underline underline-offset-4 hover:text-[var(--campus-primary)]"
              >
                <span>Club Leaderboard</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. 06 — Leadership & Verified Mentors */}
      <LeadershipMentorsSection people={mentors} sectionNumber="06" />
    </div>
  );
}
