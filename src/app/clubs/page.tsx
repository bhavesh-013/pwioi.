"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Trophy, Users } from "lucide-react";
import { getCampusMeta } from "@/config/site";
import { useCampus } from "@/components/CampusProvider";
import { usePhase2Store } from "@/components/Phase2StoreProvider";
import { CampusBadge } from "@/components/CampusBadge";

export default function ClubsPage() {
  const { campus, setCampus, buildCampusHref } = useCampus();
  const { clubs } = usePhase2Store();
  const [category, setCategory] = useState<string>("all");

  const activeMeta = getCampusMeta(campus);

  const filteredClubs = useMemo(() => {
    return clubs.filter((club) => {
      if (campus !== "all" && club.campus !== campus) return false;
      if (category !== "all" && club.category !== category) return false;
      return true;
    });
  }, [campus, category, clubs]);

  const categories = [
    "all",
    "Technical",
    "Entrepreneurship",
    "Product & Design",
    "Cultural",
    "Sports",
  ];

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <h1 className="font-[family-name:var(--font-jakarta)] text-[28px] font-bold leading-tight text-[var(--campus-dark)] sm:text-[40px]">
            Student Clubs ({activeMeta.label})
          </h1>
          <p className="mt-2 text-[15px] text-[var(--campus-text-muted)]">
            Clean, mobile-friendly club discovery with zero overlapping card
            controls. Browse student-led communities across Bengaluru, Noida,
            Pune, and Lucknow.
          </p>
        </div>

        <Link
          href={buildCampusHref("/leaderboard")}
          className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-md bg-[var(--campus-primary)] px-4 py-2 text-sm font-semibold text-white"
        >
          <Trophy className="h-4 w-4" aria-hidden="true" />
          <span>View Club Leaderboard</span>
        </Link>
      </header>

      {/* Category Pills (Accessible >=44px touch targets, no overlapping arrows) */}
      <div
        role="group"
        aria-label="Filter clubs by category"
        className="mt-7 flex flex-wrap gap-2"
      >
        {categories.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={active}
              className={`min-h-[44px] rounded-md border px-3.5 py-2 text-sm font-medium transition-colors ${
                active
                  ? "border-[var(--campus-primary)] bg-[var(--campus-primary)] font-semibold text-white"
                  : "border-[var(--campus-border)] bg-[var(--campus-surface)] text-[var(--campus-dark)] hover:bg-[var(--campus-secondary)]"
              }`}
            >
              {cat === "all" ? "All Categories" : cat}
            </button>
          );
        })}
      </div>

      {filteredClubs.length === 0 ? (
        <div className="mt-8 rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-6">
          <p className="font-semibold text-[var(--campus-dark)]">
            No clubs found for {activeMeta.label} in {category}.
          </p>
          <button
            type="button"
            onClick={() => {
              setCampus("all");
              setCategory("all");
            }}
            className="mt-3 min-h-[44px] rounded-md bg-[var(--campus-primary)] px-4 py-2 text-sm font-semibold text-white"
          >
            Show All Clubs
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredClubs.map((club) => (
            <article
              key={club.id}
              className="flex flex-col overflow-hidden rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)]"
            >
              <img
                src={club.coverImage}
                alt={club.coverAlt}
                width={480}
                height={270}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <CampusBadge campus={club.campus} />
                  <span className="text-xs font-semibold text-[var(--campus-text-muted)]">
                    {club.category}
                  </span>
                </div>

                {/* Note: clean title padding — fixes live 360px "Business Club" -> "siness Club" overlap bug */}
                <h2 className="mt-3 font-[family-name:var(--font-jakarta)] text-xl font-bold text-[var(--campus-dark)]">
                  <Link
                    href={buildCampusHref(`/clubs/${club.slug}`)}
                    className="hover:underline"
                  >
                    {club.name}
                  </Link>
                </h2>

                <p className="mt-2 flex-1 text-sm text-[var(--campus-text-muted)]">
                  {club.description}
                </p>

                <div className="mt-4 space-y-1.5 border-t border-[var(--campus-border-subtle)] pt-3 text-xs">
                  <p className="flex items-center gap-1.5 font-semibold text-[var(--campus-dark)]">
                    <Users className="h-3.5 w-3.5 text-[var(--campus-primary)]" aria-hidden="true" />
                    <span>
                      President: {club.presidentName} ({club.presidentBatch})
                    </span>
                  </p>
                  <p className="text-[var(--campus-text-muted)]">
                    {club.memberCount} members · {club.approvedEventsCount}{" "}
                    approved events · {club.semesterPoints} semester pts
                  </p>
                </div>

                <div className="mt-4">
                  <Link
                    href={buildCampusHref(`/clubs/${club.slug}`)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-[var(--campus-border)] bg-[var(--campus-bg)] px-4 py-2 text-sm font-semibold text-[var(--campus-dark)] hover:bg-[var(--campus-secondary)]"
                  >
                    <span>Explore Club Activities</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
