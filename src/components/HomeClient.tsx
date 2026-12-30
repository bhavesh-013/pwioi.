"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  MapPin,
  Users,
} from "lucide-react";
import { CAMPUSES, SITE_CONFIG, getCampusMeta, type CityCampusId } from "@/config/site";
import { useCampus } from "@/components/CampusProvider";
import { usePhase2Store } from "@/components/Phase2StoreProvider";
import { CampusBadge } from "@/components/CampusBadge";
import { LeadershipMentorsSection } from "@/components/LeadershipMentorsSection";
import {
  filterEvents,
  getConsentedStudents,
  getLeadershipAndMentors,
  getPlacementStats,
} from "@/services/pwioiService";

export function HomeClient() {
  const { campus, setCampus, buildCampusHref } = useCampus();
  const { publishedEvents, clubs } = usePhase2Store();

  const activeMeta = getCampusMeta(campus);
  const cityCampuses = CAMPUSES.filter((c) => c.id !== "all");

  const heroPhoto =
    activeMeta.heroImage ??
    "https://ik.imagekit.io/s0kb1s3cx3/PWIOI/classroom.jpeg?updatedAt=1753700923252";
  const heroAlt =
    activeMeta.heroAlt ??
    "Students collaborating inside a smart classroom at PW Institute of Innovation";

  const upcomingEvents = filterEvents(publishedEvents, {
    campus,
    tab: "upcoming",
  }).slice(0, 3);

  const visibleClubs = (
    campus === "all" ? clubs : clubs.filter((c) => c.campus === campus)
  ).slice(0, 3);

  const placementStats = getPlacementStats();
  const featuredStudents = getConsentedStudents({ campus }).slice(0, 3);
  const { mentors } = getLeadershipAndMentors();

  return (
    <div>
      {/* 1. Hero Section — Authentic Campus Photography & Dual Primary CTAs */}
      <section className="campus-paper-surface border-b border-[var(--campus-border)] bg-[var(--campus-surface)]">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-md border border-[var(--campus-border)] bg-[var(--campus-secondary)] px-3 py-1 text-xs font-semibold text-[var(--campus-dark)]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {campus === "all"
                  ? "Four Campuses · Bengaluru, Noida, Pune & Lucknow"
                  : `${activeMeta.label} Campus · ${activeMeta.themeName}`}
              </span>
            </div>

            <h1 className="mt-4 font-[family-name:var(--font-jakarta)] text-[30px] font-bold leading-[1.15] text-[var(--campus-dark)] sm:text-[42px]">
              Empowering Innovation &amp; Leadership at PWIOI
            </h1>

            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[var(--campus-text-muted)] sm:text-base">
              {campus === "all"
                ? "PW Institute of Innovation unites four industry-integrated campuses across India. Explore year-by-year curriculum, student-led clubs, upcoming campus events, and verified student outcomes."
                : `${activeMeta.tagline} Browse local events, student clubs, academic mentors, and verified student outcomes for ${activeMeta.label}.`}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={buildCampusHref("/campuses")}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--campus-primary)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--campus-primary-hover)]"
              >
                <span>Explore Campuses</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={buildCampusHref("/academics")}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[var(--campus-primary)] bg-[var(--campus-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--campus-dark)] hover:bg-[var(--campus-secondary)]"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>View Curriculum</span>
              </Link>
            </div>

            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-[var(--campus-border-subtle)] pt-6">
              <div>
                <dt className="text-xs font-medium text-[var(--campus-text-muted)]">
                  Schools
                </dt>
                <dd className="mt-0.5 font-[family-name:var(--font-jakarta)] text-lg font-bold text-[var(--campus-dark)]">
                  SOT &amp; SOM
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[var(--campus-text-muted)]">
                  Active Students
                </dt>
                <dd className="mt-0.5 font-[family-name:var(--font-jakarta)] text-lg font-bold text-[var(--campus-dark)]">
                  820
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[var(--campus-text-muted)]">
                  Active Clubs
                </dt>
                <dd className="mt-0.5 font-[family-name:var(--font-jakarta)] text-lg font-bold text-[var(--campus-dark)]">
                  28 (4 Cities)
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6">
            <figure className="overflow-hidden rounded-lg border border-[var(--campus-border)] bg-[var(--campus-bg)]">
              <img
                src={heroPhoto}
                alt={heroAlt}
                width={960}
                height={640}
                className="aspect-[16/10] w-full object-cover"
              />
              <figcaption className="flex items-center justify-between border-t border-[var(--campus-border-subtle)] bg-[var(--campus-surface)] px-4 py-2.5 text-xs text-[var(--campus-text-muted)]">
                <span>{heroAlt}</span>
                <span className="font-semibold text-[var(--campus-dark)]">
                  {activeMeta.label}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. Four Campus Discovery Cards */}
      <section aria-labelledby="campuses-heading" className="py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="campuses-heading"
                className="font-[family-name:var(--font-jakarta)] text-2xl font-bold text-[var(--campus-dark)] sm:text-3xl"
              >
                Four Campuses. One Shared Standard.
              </h2>
              <p className="mt-1.5 text-[15px] text-[var(--campus-text-muted)]">
                Select a campus to filter events, clubs, and campus life across the
                site, or open its city guide.
              </p>
            </div>
            <Link
              href={buildCampusHref("/campuses")}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--campus-primary)] underline underline-offset-4 hover:text-[var(--campus-dark)]"
            >
              <span>Compare all 4 campuses</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cityCampuses.map((c) => {
              const isSelected = campus === c.id;
              return (
                <article
                  key={c.id}
                  className={`flex flex-col overflow-hidden rounded-lg border bg-[var(--campus-surface)] transition-colors ${
                    isSelected
                      ? "border-[var(--campus-primary)] ring-2 ring-[var(--campus-primary)]/20"
                      : "border-[var(--campus-border)]"
                  }`}
                >
                  <img
                    src={c.heroImage}
                    alt={c.heroAlt ?? `PWIOI ${c.label} campus`}
                    width={480}
                    height={300}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-[family-name:var(--font-jakarta)] text-lg font-bold text-[var(--campus-dark)]">
                        {c.label}
                      </h3>
                      <span className="rounded bg-[var(--campus-secondary)] px-2 py-0.5 text-xs font-semibold text-[var(--campus-dark)]">
                        {c.clubCount} Clubs
                      </span>
                    </div>
                    <p className="mt-2 flex-1 text-sm text-[var(--campus-text-muted)]">
                      {c.tagline}
                    </p>
                    <div className="mt-4 flex items-center gap-2 border-t border-[var(--campus-border-subtle)] pt-3">
                      <button
                        type="button"
                        onClick={() => setCampus(c.id as CityCampusId)}
                        className={`inline-flex min-h-[44px] flex-1 items-center justify-center rounded-md px-3 py-2 text-xs font-semibold transition-colors ${
                          isSelected
                            ? "bg-[var(--campus-primary)] text-white"
                            : "border border-[var(--campus-border)] bg-[var(--campus-bg)] text-[var(--campus-dark)] hover:bg-[var(--campus-secondary)]"
                        }`}
                      >
                        {isSelected ? "Active View" : `Switch to ${c.label}`}
                      </button>
                      <Link
                        href={`/campuses/${c.id}?campus=${c.id}`}
                        aria-label={`Open ${c.label} campus details`}
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--campus-border)] text-[var(--campus-dark)] hover:bg-[var(--campus-bg)]"
                      >
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Upcoming Campus Events */}
      <section
        aria-labelledby="events-heading"
        className="border-t border-[var(--campus-border-subtle)] bg-[var(--campus-surface)] py-14"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="events-heading"
                className="font-[family-name:var(--font-jakarta)] text-2xl font-bold text-[var(--campus-dark)] sm:text-3xl"
              >
                Upcoming Campus Events
              </h2>
              <p className="mt-1.5 text-[15px] text-[var(--campus-text-muted)]">
                Workshops, hackathons, and parent open houses filtered for{" "}
                <strong className="text-[var(--campus-dark)]">
                  {activeMeta.label}
                </strong>
                .
              </p>
            </div>
            <Link
              href={buildCampusHref("/events")}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--campus-primary)] underline underline-offset-4 hover:text-[var(--campus-dark)]"
            >
              <span>View all events</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {upcomingEvents.length === 0 ? (
            <div className="mt-6 rounded-lg border border-[var(--campus-border)] bg-[var(--campus-bg)] p-6">
              <p className="font-semibold text-[var(--campus-dark)]">
                No upcoming events scheduled for {activeMeta.label} right now.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setCampus("all")}
                  className="min-h-[44px] rounded-md bg-[var(--campus-primary)] px-4 py-2 text-sm font-semibold text-white"
                >
                  View all 4 campuses
                </button>
                <Link
                  href={buildCampusHref("/events")}
                  className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--campus-border)] bg-[var(--campus-surface)] px-4 py-2 text-sm font-semibold text-[var(--campus-dark)]"
                >
                  Browse past events
                </Link>
              </div>
            </div>
          ) : (
            <div className="mt-7 grid gap-5 md:grid-cols-3">
              {upcomingEvents.map((evt) => (
                <article
                  key={evt.id}
                  className="flex flex-col overflow-hidden rounded-lg border border-[var(--campus-border)] bg-[var(--campus-bg)]"
                >
                  <img
                    src={evt.coverImage}
                    alt={evt.coverAlt}
                    width={480}
                    height={280}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <CampusBadge campus={evt.campus} />
                      <span className="text-xs font-medium text-[var(--campus-text-muted)]">
                        {evt.category}
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-[family-name:var(--font-jakarta)] text-lg font-bold text-[var(--campus-dark)]">
                      <Link
                        href={buildCampusHref(`/events/${evt.slug}`)}
                        className="hover:underline"
                      >
                        {evt.title}
                      </Link>
                    </h3>
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--campus-text-muted)]">
                      <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        {evt.dateISO} · {evt.timeIST}
                      </span>
                    </p>
                    <p className="mt-2 flex-1 text-sm text-[var(--campus-text-muted)]">
                      {evt.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-[var(--campus-border-subtle)] pt-3 text-sm">
                      <span className="text-xs font-semibold text-[var(--campus-dark)]">
                        {evt.clubName}
                      </span>
                      <Link
                        href={buildCampusHref(`/events/${evt.slug}`)}
                        className="inline-flex min-h-[44px] items-center font-semibold text-[var(--campus-primary)] underline underline-offset-4"
                      >
                        Details &amp; RSVP
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Academic Journey Overview */}
      <section aria-labelledby="academics-overview-heading" className="py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2
              id="academics-overview-heading"
              className="font-[family-name:var(--font-jakarta)] text-2xl font-bold text-[var(--campus-dark)] sm:text-3xl"
            >
              Clear Year-by-Year Academic Progression
            </h2>
            <p className="mt-2 text-[15px] text-[var(--campus-text-muted)]">
              Every semester pairs foundational theory with practical shipped
              projects and verified practitioner mentors—clearly explained for
              both students and parents.
            </p>
          </div>

          <div className="mt-7 grid gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-6">
              <span className="rounded bg-[var(--campus-secondary)] px-2.5 py-1 text-xs font-semibold text-[var(--campus-dark)]">
                4-Year Program · 754 Students
              </span>
              <h3 className="mt-3 font-[family-name:var(--font-jakarta)] text-xl font-bold text-[var(--campus-dark)]">
                School of Technology (SOT)
              </h3>
              <p className="mt-2 text-sm text-[var(--campus-text-muted)]">
                Progresses from structured C++/Python and accessible web craft in
                Year 1 to full-stack APIs, applied AI, cloud infrastructure, and
                industry internships across Years 2–4.
              </p>
              <ul className="mt-4 space-y-1.5 text-sm text-[var(--campus-dark)]">
                <li>• Year 1: Programming Logic, DSA &amp; Frontend Foundations</li>
                <li>• Year 2: Backend APIs, SQL Databases &amp; Applied ML</li>
                <li>• Year 3–4: Distributed Cloud, Capstones &amp; Residency</li>
              </ul>
              <div className="mt-5">
                <Link
                  href="/academics?school=SOT"
                  className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-[var(--campus-primary)] underline underline-offset-4"
                >
                  <span>Explore SOT Semesters 1–8</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-6">
              <span className="rounded bg-[var(--campus-secondary)] px-2.5 py-1 text-xs font-semibold text-[var(--campus-dark)]">
                Management Track · 66 Students
              </span>
              <h3 className="mt-3 font-[family-name:var(--font-jakarta)] text-xl font-bold text-[var(--campus-dark)]">
                School of Management (SOM)
              </h3>
              <p className="mt-2 text-sm text-[var(--campus-text-muted)]">
                Combines quantitative economics, financial modeling, SQL funnel
                analytics, and venture execution so graduates speak both business
                and product fluency.
              </p>
              <ul className="mt-4 space-y-1.5 text-sm text-[var(--campus-dark)]">
                <li>• Year 1: Unit Economics, Accounting &amp; Market Studies</li>
                <li>• Year 2: PRD Authoring, SQL Analytics &amp; GTM Launches</li>
                <li>• Year 3–4: Corporate Finance, Ventures &amp; Internships</li>
              </ul>
              <div className="mt-5">
                <Link
                  href="/academics?school=SOM"
                  className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-[var(--campus-primary)] underline underline-offset-4"
                >
                  <span>Explore SOM Semesters 1–8</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Campus Life & Student Clubs */}
      <section
        aria-labelledby="clubs-snapshot-heading"
        className="border-t border-[var(--campus-border-subtle)] bg-[var(--campus-surface)] py-14"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="clubs-snapshot-heading"
                className="font-[family-name:var(--font-jakarta)] text-2xl font-bold text-[var(--campus-dark)] sm:text-3xl"
              >
                Campus Life &amp; Student-Led Clubs
              </h2>
              <p className="mt-1.5 text-[15px] text-[var(--campus-text-muted)]">
                28 active technical, startup, design, cultural, and sports clubs
                driving peer learning across 4 cities.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href={buildCampusHref("/clubs")}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--campus-primary)] underline underline-offset-4"
              >
                <span>Browse clubs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={buildCampusHref("/campus-life")}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--campus-dark)] underline underline-offset-4"
              >
                <span>Explore campus life</span>
              </Link>
            </div>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {visibleClubs.map((club) => (
              <article
                key={club.id}
                className="flex flex-col rounded-lg border border-[var(--campus-border)] bg-[var(--campus-bg)] p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <CampusBadge campus={club.campus} />
                  <span className="text-xs font-medium text-[var(--campus-text-muted)]">
                    {club.category}
                  </span>
                </div>
                <h3 className="mt-3 font-[family-name:var(--font-jakarta)] text-lg font-bold text-[var(--campus-dark)]">
                  <Link
                    href={buildCampusHref(`/clubs/${club.slug}`)}
                    className="hover:underline"
                  >
                    {club.name}
                  </Link>
                </h3>
                <p className="mt-2 flex-1 text-sm text-[var(--campus-text-muted)]">
                  {club.description}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-[var(--campus-border-subtle)] pt-3 text-xs text-[var(--campus-text-muted)]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[var(--campus-dark)]">
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    Led by {club.presidentName} ({club.presidentBatch})
                  </span>
                  <span className="font-semibold text-[var(--campus-primary)]">
                    {club.semesterPoints} pts
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Verified Student Achievements & Placement Snapshot */}
      <section aria-labelledby="rockstars-snapshot-heading" className="py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="rockstars-snapshot-heading"
                className="font-[family-name:var(--font-jakarta)] text-2xl font-bold text-[var(--campus-dark)] sm:text-3xl"
              >
                {SITE_CONFIG.showcaseLabel} &amp; Verified Outcomes
              </h2>
              <p className="mt-1.5 text-[15px] text-[var(--campus-text-muted)]">
                Consented student profiles, internships, and placement outcomes.
                Last updated: {placementStats.lastUpdated}.
              </p>
            </div>
            <Link
              href={buildCampusHref(SITE_CONFIG.showcasePath)}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--campus-primary)] underline underline-offset-4"
            >
              <span>Open {SITE_CONFIG.showcaseLabel} &amp; Reports</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-4 rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-5 sm:grid-cols-4">
            <div>
              <dt className="text-xs font-medium text-[var(--campus-text-muted)]">
                Full-Time Placed
              </dt>
              <dd className="mt-1 font-[family-name:var(--font-jakarta)] text-2xl font-bold text-[var(--campus-dark)]">
                {placementStats.fullTimePlaced}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[var(--campus-text-muted)]">
                Active Internships
              </dt>
              <dd className="mt-1 font-[family-name:var(--font-jakarta)] text-2xl font-bold text-[var(--campus-dark)]">
                {placementStats.activeInternships}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[var(--campus-text-muted)]">
                Ready to Hire
              </dt>
              <dd className="mt-1 font-[family-name:var(--font-jakarta)] text-2xl font-bold text-[var(--campus-dark)]">
                {placementStats.readyToHire}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[var(--campus-text-muted)]">
                Hiring Partners
              </dt>
              <dd className="mt-1 font-[family-name:var(--font-jakarta)] text-2xl font-bold text-[var(--campus-dark)]">
                {placementStats.hiringPartnersCount}+
              </dd>
            </div>
          </dl>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {featuredStudents.map((stu) => (
              <article
                key={stu.id}
                className="flex items-start gap-4 rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-4"
              >
                <img
                  src={stu.photoUrl}
                  alt={`${stu.name}, ${stu.school} ${stu.batch}`}
                  width={64}
                  height={64}
                  className="h-16 w-16 shrink-0 rounded-lg border border-[var(--campus-border)] object-cover object-top"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <CampusBadge campus={stu.campus} />
                    <span className="text-xs font-medium text-[var(--campus-text-muted)]">
                      {stu.school} · {stu.batch}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-[family-name:var(--font-jakarta)] text-base font-bold text-[var(--campus-dark)]">
                    {stu.name}
                  </h3>
                  <p className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-[var(--status-success-fg)]">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {stu.company ? `${stu.role} · ${stu.company}` : stu.status}
                    </span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Leadership & Mentors */}
      <LeadershipMentorsSection people={mentors} />
    </div>
  );
}
