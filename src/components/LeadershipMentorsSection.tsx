"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
} from "lucide-react";
import type { PersonProfile } from "@/types/pwioi";

/**
 * Refined Editorial Leadership & Mentors section:
 * - Strictly SOT, SOM, and Core Leadership only
 * - Uniform 3 scannable lines + descriptive aria-label on LinkedIn
 * - Accessible Prev / Next + 1 / N counter (44x44px touch targets)
 */
export function LeadershipMentorsSection({
  people,
  title = "Leadership & Verified Mentors",
  subtitle = "Academic leaders and industry practitioners guiding School of Technology and School of Management cohorts.",
  sectionNumber = "06",
}: {
  people: PersonProfile[];
  title?: string;
  subtitle?: string;
  sectionNumber?: string;
}) {
  const pageSize = 3;
  const totalPages = Math.max(1, Math.ceil(people.length / pageSize));
  const [pageIndex, setPageIndex] = useState(0);
  const [selectedPerson, setSelectedPerson] = useState<PersonProfile | null>(
    null
  );

  const visiblePeople = people.slice(
    pageIndex * pageSize,
    pageIndex * pageSize + pageSize
  );

  return (
    <section
      aria-labelledby="leadership-heading"
      className="border-t border-[var(--campus-border)] bg-[var(--campus-surface)] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="flex flex-col gap-5 border-b border-[var(--campus-border)] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="type-caption font-semibold uppercase tracking-widest text-[var(--campus-primary)]">
              {sectionNumber} · Mentorship &amp; Governance
            </p>
            <h2
              id="leadership-heading"
              className="type-section mt-1.5 text-[var(--campus-dark)]"
            >
              {title}
            </h2>
            <p className="mt-2 max-w-2xl text-[16px] text-[var(--campus-text)]">
              {subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                setPageIndex((p) => (p - 1 + totalPages) % totalPages)
              }
              aria-label="Previous mentors"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[6px] border border-[var(--campus-border)] bg-[var(--campus-bg)] text-[var(--campus-dark)] transition-colors hover:bg-[var(--campus-secondary)]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <span
              aria-live="polite"
              className="min-w-[4rem] text-center text-[14px] font-semibold text-[var(--campus-dark)]"
            >
              {pageIndex + 1} / {totalPages}
            </span>
            <button
              type="button"
              onClick={() => setPageIndex((p) => (p + 1) % totalPages)}
              aria-label="Next mentors"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[6px] border border-[var(--campus-border)] bg-[var(--campus-bg)] text-[var(--campus-dark)] transition-colors hover:bg-[var(--campus-secondary)]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {visiblePeople.map((person) => (
            <article
              key={person.id}
              className="flex flex-col rounded-[6px] border border-[var(--campus-border)] bg-[var(--campus-bg)] p-5 transition-colors"
            >
              <div className="flex items-start gap-4">
                <img
                  src={person.photoUrl}
                  alt={`${person.name}, ${person.role}`}
                  width={72}
                  height={72}
                  style={{ objectPosition: person.photoPosition ?? "center top" }}
                  className="h-18 w-18 shrink-0 rounded-[4px] border border-[var(--campus-border)] object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-[var(--campus-primary)]">
                    {person.school === "Leadership"
                      ? "Core Leadership"
                      : person.school === "SOT"
                      ? "School of Technology"
                      : "School of Management"}
                  </p>
                  <h3 className="type-card mt-1 text-[var(--campus-dark)]">
                    {person.name}
                  </h3>
                </div>
              </div>

              {/* 3 scannable lines */}
              <dl className="mt-4 space-y-2 text-[14px]">
                <div>
                  <dt className="sr-only">Role and Organization</dt>
                  <dd className="font-semibold text-[var(--campus-dark)]">
                    {person.role} · {person.organization}
                  </dd>
                </div>
                <div className="flex items-start gap-2 text-[var(--campus-text)]">
                  <GraduationCap
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--campus-primary)]"
                    aria-hidden="true"
                  />
                  <dt className="sr-only">Education and Credential</dt>
                  <dd>{person.credential}</dd>
                </div>
                <div>
                  <dt className="sr-only">Mentors In</dt>
                  <dd className="flex flex-wrap gap-1.5 pt-1">
                    {person.mentorsIn.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[4px] border border-[var(--campus-border)] bg-[var(--campus-surface)] px-2 py-0.5 text-[12px] font-medium text-[var(--campus-dark)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>

              <div className="mt-auto flex items-center justify-between gap-3 border-t border-[var(--campus-border)] pt-4 text-[14px]">
                {person.bio ? (
                  <button
                    type="button"
                    onClick={() => setSelectedPerson(person)}
                    className="min-h-[44px] font-medium text-[var(--campus-primary)] underline underline-offset-4 hover:text-[var(--campus-dark)]"
                  >
                    Read bio
                  </button>
                ) : (
                  <span className="type-caption text-[var(--campus-text-muted)]">
                    Verified Mentor
                  </span>
                )}

                {person.linkedinUrl && (
                  <a
                    href={person.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Connect with ${person.name} on LinkedIn`}
                    className="inline-flex min-h-[44px] items-center gap-1 rounded-[4px] border border-[var(--campus-border)] bg-[var(--campus-surface)] px-3 py-2 text-[13px] font-semibold text-[var(--campus-dark)] transition-colors hover:bg-[var(--campus-secondary)]"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Bio Modal */}
      {selectedPerson && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="mentor-bio-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
          onClick={() => setSelectedPerson(null)}
        >
          <div
            className="w-full max-w-md rounded-[6px] border border-[var(--campus-border)] bg-[var(--campus-surface)] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h3
              id="mentor-bio-title"
              className="type-card text-[var(--campus-dark)]"
            >
              {selectedPerson.name}
            </h3>
            <p className="mt-1 text-sm font-semibold text-[var(--campus-primary)]">
              {selectedPerson.role} · {selectedPerson.organization}
            </p>
            <p className="mt-3 text-sm text-[var(--campus-text)]">
              {selectedPerson.credential}
            </p>
            {selectedPerson.bio && (
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--campus-dark)]">
                {selectedPerson.bio}
              </p>
            )}
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedPerson(null)}
                className="min-h-[44px] rounded-[6px] bg-[var(--campus-primary)] px-4 py-2 text-[15px] font-semibold text-white hover:bg-[var(--campus-primary-hover)]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
