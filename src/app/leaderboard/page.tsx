"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp, Info, Trophy } from "lucide-react";
import { LEADERBOARD_SCORING_RULES, getCampusMeta } from "@/config/site";
import { useCampus } from "@/components/CampusProvider";
import { usePhase2Store } from "@/components/Phase2StoreProvider";
import { CampusBadge } from "@/components/CampusBadge";

type Timeframe = "This Month" | "This Semester" | "All Time";

export default function LeaderboardPage() {
  const { campus, buildCampusHref } = useCampus();
  const { clubs } = usePhase2Store();

  const [timeframe, setTimeframe] = useState<Timeframe>("This Semester");
  const [expandedClubId, setExpandedClubId] = useState<string | null>(null);

  const activeMeta = getCampusMeta(campus);

  const rankedClubs = useMemo(() => {
    const filtered =
      campus === "all" ? clubs : clubs.filter((c) => c.campus === campus);

    const getPoints = (c: (typeof clubs)[number]) =>
      timeframe === "This Month"
        ? c.monthlyPoints
        : timeframe === "This Semester"
        ? c.semesterPoints
        : c.allTimePoints;

    return [...filtered].sort((a, b) => {
      const ptsDiff = getPoints(b) - getPoints(a);
      if (ptsDiff !== 0) return ptsDiff;
      return b.approvedEventsCount - a.approvedEventsCount;
    });
  }, [campus, clubs, timeframe]);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded bg-[var(--campus-secondary)] px-2.5 py-1 text-xs font-semibold text-[var(--campus-dark)]">
            <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
            Phase 2 · Transparent Accountability
          </span>
          <h1 className="mt-3 font-[family-name:var(--font-jakarta)] text-[28px] font-bold leading-tight text-[var(--campus-dark)] sm:text-[40px]">
            Club Leaderboard ({activeMeta.label})
          </h1>
          <p className="mt-2 text-[15px] text-[var(--campus-text-muted)]">
            Rankings update only from admin-approved, published events, verified
            recaps, and on-time monthly work logs.
          </p>
        </div>

        {/* Timeframe Switcher */}
        <div role="tablist" aria-label="Leaderboard timeframe" className="flex flex-wrap gap-2">
          {(["This Month", "This Semester", "All Time"] as Timeframe[]).map(
            (tf) => (
              <button
                key={tf}
                type="button"
                role="tab"
                aria-selected={timeframe === tf}
                onClick={() => setTimeframe(tf)}
                className={`min-h-[44px] rounded-md px-3.5 py-2 text-sm font-semibold ${
                  timeframe === tf
                    ? "bg-[var(--campus-primary)] text-white"
                    : "border border-[var(--campus-border)] bg-[var(--campus-surface)] text-[var(--campus-dark)]"
                }`}
              >
                {tf}
              </button>
            )
          )}
        </div>
      </header>

      {/* Leaderboard Table */}
      <div className="mt-8 overflow-x-auto rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[var(--campus-border)] bg-[var(--campus-secondary)] text-xs uppercase tracking-wider text-[var(--campus-dark)]">
            <tr>
              <th className="px-4 py-3">Rank</th>
              <th className="px-4 py-3">Club Name</th>
              <th className="px-4 py-3">Campus</th>
              <th className="px-4 py-3">Approved Events</th>
              <th className="px-4 py-3">Work Logs</th>
              <th className="px-4 py-3">Total Points</th>
              <th className="px-4 py-3">Breakdown</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--campus-border-subtle)]">
            {rankedClubs.map((club, index) => {
              const points =
                timeframe === "This Month"
                  ? club.monthlyPoints
                  : timeframe === "This Semester"
                  ? club.semesterPoints
                  : club.allTimePoints;
              const isExpanded = expandedClubId === club.id;

              return (
                <React.Fragment key={club.id}>
                  <tr>
                    <td className="px-4 py-3.5 font-[family-name:var(--font-jakarta)] text-base font-bold text-[var(--campus-dark)]">
                      #{index + 1}
                    </td>
                    <td className="px-4 py-3.5">
                      <Link
                        href={buildCampusHref(`/clubs/${club.slug}`)}
                        className="font-semibold text-[var(--campus-dark)] hover:underline"
                      >
                        {club.name}
                      </Link>
                      <p className="text-xs text-[var(--campus-text-muted)]">
                        President: {club.presidentName} ({club.presidentBatch})
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <CampusBadge campus={club.campus} />
                    </td>
                    <td className="px-4 py-3.5 font-medium">
                      {club.approvedEventsCount}
                    </td>
                    <td className="px-4 py-3.5 font-medium">
                      {club.workLogsCount}
                    </td>
                    <td className="px-4 py-3.5 font-[family-name:var(--font-jakarta)] text-base font-bold text-[var(--campus-primary)]">
                      {points} pts
                    </td>
                    <td className="px-4 py-3.5">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setExpandedClubId(isExpanded ? null : club.id)
                        }
                        className="inline-flex min-h-[44px] items-center gap-1 rounded-md border border-[var(--campus-border)] px-3 py-1.5 text-xs font-semibold text-[var(--campus-dark)] hover:bg-[var(--campus-bg)]"
                      >
                        <span>Details</span>
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </td>
                  </tr>

                  {isExpanded && (
                    <tr className="bg-[var(--campus-bg)]">
                      <td colSpan={7} className="px-4 py-4">
                        <div className="grid gap-3 text-xs sm:grid-cols-4">
                          <div className="rounded border border-[var(--campus-border)] bg-[var(--campus-surface)] p-3">
                            <p className="text-[var(--campus-text-muted)]">
                              Hosted Events (+50 pts)
                            </p>
                            <p className="mt-1 font-bold text-[var(--campus-dark)]">
                              {club.approvedEventsCount} approved
                            </p>
                          </div>
                          <div className="rounded border border-[var(--campus-border)] bg-[var(--campus-surface)] p-3">
                            <p className="text-[var(--campus-text-muted)]">
                              Verified Galleries (+20 pts)
                            </p>
                            <p className="mt-1 font-bold text-[var(--campus-dark)]">
                              {club.verifiedGalleryCount} albums (≥ 5 photos)
                            </p>
                          </div>
                          <div className="rounded border border-[var(--campus-border)] bg-[var(--campus-surface)] p-3">
                            <p className="text-[var(--campus-text-muted)]">
                              Monthly Work Logs (+30 pts)
                            </p>
                            <p className="mt-1 font-bold text-[var(--campus-dark)]">
                              {club.workLogsCount} on-time logs
                            </p>
                          </div>
                          <div className="rounded border border-[var(--campus-border)] bg-[var(--campus-surface)] p-3">
                            <p className="text-[var(--campus-text-muted)]">
                              Attendance Milestones (+25 pts)
                            </p>
                            <p className="mt-1 font-bold text-[var(--campus-dark)]">
                              {club.attendanceMilestonesCount} events ≥ 50 attendees
                            </p>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Provisional Scoring Configuration Reference (PRD §6.2) */}
      <section className="mt-10 rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-6">
        <h2 className="flex items-center gap-2 font-[family-name:var(--font-jakarta)] text-lg font-bold text-[var(--campus-dark)]">
          <Info className="h-5 w-5 text-[var(--campus-primary)]" aria-hidden="true" />
          <span>Provisional Scoring Rules (PRD §6.2)</span>
        </h2>
        <p className="mt-1 text-xs text-[var(--campus-text-muted)]">
          Points accrue only after an Admin marks a submission Published.
          Tie-breakers: (1) higher count of approved events → (2) higher
          verified attendance → (3) earliest submission timestamp.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {LEADERBOARD_SCORING_RULES.map((rule) => (
            <div
              key={rule.id}
              className="rounded-md border border-[var(--campus-border-subtle)] bg-[var(--campus-bg)] p-3.5 text-xs"
            >
              <span className="font-bold text-[var(--campus-primary)]">
                +{rule.points} pts
              </span>
              <p className="mt-1 font-semibold text-[var(--campus-dark)]">
                {rule.label}
              </p>
              <p className="mt-1 text-[var(--campus-text-muted)]">{rule.cap}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
