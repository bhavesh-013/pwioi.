"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  GraduationCap,
} from "lucide-react";
import { getCurriculum, getMentorById } from "@/services/pwioiService";
import type { SchoolId } from "@/types/pwioi";

function AcademicsExplorerInner() {
  const searchParams = useSearchParams();
  const [school, setSchool] = useState<SchoolId>("SOT");
  const [year, setYear] = useState<1 | 2 | 3 | 4>(1);
  const [expandedSemesters, setExpandedSemesters] = useState<number[]>([1]);

  useEffect(() => {
    const paramSchool = searchParams.get("school")?.toUpperCase();
    if (paramSchool === "SOM" || paramSchool === "SOT") {
      setSchool(paramSchool);
    }
  }, [searchParams]);

  const semesters = getCurriculum(school).filter((s) => s.year === year);

  const toggleSemester = (semNum: number) => {
    setExpandedSemesters((prev) =>
      prev.includes(semNum)
        ? prev.filter((s) => s !== semNum)
        : [...prev, semNum]
    );
  };

  const handleSchoolChange = (next: SchoolId) => {
    setSchool(next);
    setYear(1);
    setExpandedSemesters([1]);
  };

  const handleYearChange = (nextYear: 1 | 2 | 3 | 4) => {
    setYear(nextYear);
    const firstSem = (nextYear - 1) * 2 + 1;
    setExpandedSemesters([firstSem]);
  };

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
      <header className="max-w-3xl">
        <span className="inline-block rounded bg-[var(--campus-secondary)] px-2.5 py-1 text-xs font-semibold text-[var(--campus-dark)]">
          Interactive Curriculum Explorer
        </span>
        <h1 className="mt-3 font-[family-name:var(--font-jakarta)] text-[28px] font-bold leading-tight text-[var(--campus-dark)] sm:text-[40px]">
          Academics &amp; Year-by-Year Curriculum
        </h1>
        <p className="mt-3 text-[15px] text-[var(--campus-text-muted)] sm:text-base">
          Designed for both students and parents: inspect what is taught each
          semester, why it matters in real careers, concrete projects shipped,
          and the verified mentors leading each subject.
        </p>
      </header>

      {/* School Toggle — Strictly SOT & SOM only */}
      <div className="mt-8 flex flex-col gap-4 rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label="Select School" className="flex flex-wrap gap-2">
          <button
            type="button"
            role="tab"
            aria-selected={school === "SOT"}
            onClick={() => handleSchoolChange("SOT")}
            className={`min-h-[44px] rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
              school === "SOT"
                ? "bg-[var(--campus-primary)] text-white"
                : "border border-[var(--campus-border)] bg-[var(--campus-bg)] text-[var(--campus-dark)] hover:bg-[var(--campus-secondary)]"
            }`}
          >
            School of Technology (SOT)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={school === "SOM"}
            onClick={() => handleSchoolChange("SOM")}
            className={`min-h-[44px] rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
              school === "SOM"
                ? "bg-[var(--campus-primary)] text-white"
                : "border border-[var(--campus-border)] bg-[var(--campus-bg)] text-[var(--campus-dark)] hover:bg-[var(--campus-secondary)]"
            }`}
          >
            School of Management (SOM)
          </button>
        </div>

        {/* Year 1-4 Navigation */}
        <div role="tablist" aria-label="Select Academic Year" className="flex flex-wrap gap-2">
          {([1, 2, 3, 4] as const).map((y) => (
            <button
              key={y}
              type="button"
              role="tab"
              aria-selected={year === y}
              onClick={() => handleYearChange(y)}
              className={`min-h-[44px] rounded-md border px-3.5 py-2 text-sm font-semibold transition-colors ${
                year === y
                  ? "border-[var(--campus-primary)] bg-[var(--campus-secondary)] text-[var(--campus-dark)]"
                  : "border-[var(--campus-border)] bg-[var(--campus-surface)] text-[var(--campus-text-muted)] hover:bg-[var(--campus-bg)]"
              }`}
            >
              Year {y}
            </button>
          ))}
        </div>
      </div>

      {/* Semester Accordions */}
      <div className="mt-6 space-y-4">
        {semesters.map((sem) => {
          const isOpen = expandedSemesters.includes(sem.semester);
          return (
            <section
              key={`${school}-sem-${sem.semester}`}
              className="rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)]"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleSemester(sem.semester)}
                className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-[var(--campus-secondary)] px-2 py-0.5 text-xs font-semibold text-[var(--campus-dark)]">
                      Year {sem.year} · Sem {sem.semester}
                    </span>
                    {sem.status === "in_review" && (
                      <span className="inline-flex items-center gap-1 rounded border border-[var(--status-warning-border)] bg-[var(--status-warning-bg)] px-2 py-0.5 text-xs font-semibold text-[var(--status-warning-fg)]">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        Curriculum in review
                      </span>
                    )}
                  </div>
                  <h2 className="mt-1.5 font-[family-name:var(--font-jakarta)] text-lg font-bold text-[var(--campus-dark)] sm:text-xl">
                    {sem.title}
                  </h2>
                  <p className="mt-1 text-sm text-[var(--campus-text-muted)]">
                    {sem.summary}
                  </p>
                </div>
                {isOpen ? (
                  <ChevronUp className="h-5 w-5 shrink-0 text-[var(--campus-dark)]" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-5 w-5 shrink-0 text-[var(--campus-dark)]" aria-hidden="true" />
                )}
              </button>

              {isOpen && (
                <div className="border-t border-[var(--campus-border-subtle)] bg-[var(--campus-bg)] p-5">
                  {sem.status === "in_review" || sem.modules.length === 0 ? (
                    <div className="rounded-md border border-[var(--status-warning-border)] bg-[var(--status-warning-bg)] p-5">
                      <h3 className="font-[family-name:var(--font-jakarta)] text-base font-bold text-[var(--status-warning-fg)]">
                        Curriculum in Review
                      </h3>
                      <p className="mt-1 text-sm text-[var(--status-warning-fg)]">
                        Official subject syllabi and mentor assignments for{" "}
                        {school} Semester {sem.semester} are currently being
                        finalized by the Academic Board. We do not publish
                        unverified placeholders.
                      </p>
                    </div>
                  ) : (
                    <div className="grid gap-5 lg:grid-cols-2">
                      {sem.modules.map((mod) => (
                        <article
                          key={mod.id}
                          className="flex flex-col rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold uppercase tracking-wider text-[var(--campus-primary)]">
                              {mod.code}
                            </span>
                            <BookOpen
                              className="h-4 w-4 text-[var(--campus-primary)]"
                              aria-hidden="true"
                            />
                          </div>
                          <h3 className="mt-1 font-[family-name:var(--font-jakarta)] text-lg font-bold text-[var(--campus-dark)]">
                            {mod.title}
                          </h3>

                          <div className="mt-4 space-y-3 text-sm">
                            <div>
                              <h4 className="font-semibold text-[var(--campus-dark)]">
                                1. What students learn
                              </h4>
                              <p className="mt-0.5 text-[var(--campus-text-muted)]">
                                {mod.what}
                              </p>
                            </div>
                            <div>
                              <h4 className="font-semibold text-[var(--campus-dark)]">
                                2. Why it matters (Parent &amp; Career View)
                              </h4>
                              <p className="mt-0.5 text-[var(--campus-text-muted)]">
                                {mod.why}
                              </p>
                            </div>
                            <div>
                              <h4 className="font-semibold text-[var(--campus-dark)]">
                                3. Learning outcomes
                              </h4>
                              <ul className="mt-1 space-y-1 text-[var(--campus-text-muted)]">
                                {mod.outcomes.map((out) => (
                                  <li key={out}>• {out}</li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="mt-4 border-t border-[var(--campus-border-subtle)] pt-3 text-xs">
                            <p className="font-semibold text-[var(--campus-dark)]">
                              Skills &amp; Shipped Projects:
                            </p>
                            <div className="mt-1.5 flex flex-wrap gap-1.5">
                              {mod.skills.map((sk) => (
                                <span
                                  key={sk}
                                  className="rounded border border-[var(--campus-border)] bg-[var(--campus-bg)] px-2 py-0.5 font-medium text-[var(--campus-dark)]"
                                >
                                  {sk}
                                </span>
                              ))}
                            </div>
                            <p className="mt-2 text-[var(--campus-text-muted)]">
                              <strong className="text-[var(--campus-dark)]">
                                Project:
                              </strong>{" "}
                              {mod.projects.join(", ")}
                            </p>
                          </div>

                          {/* Linked Mentors */}
                          <div className="mt-4 border-t border-[var(--campus-border-subtle)] pt-3">
                            <p className="text-xs font-semibold text-[var(--campus-dark)]">
                              Assigned Mentors
                            </p>
                            <div className="mt-2 flex flex-wrap gap-2">
                              {mod.mentorIds.map((id) => {
                                const m = getMentorById(id);
                                if (!m) return null;
                                return (
                                  <div
                                    key={m.id}
                                    className="flex items-center gap-2 rounded-md border border-[var(--campus-border)] bg-[var(--campus-bg)] px-2.5 py-1.5 text-xs"
                                  >
                                    <GraduationCap
                                      className="h-3.5 w-3.5 shrink-0 text-[var(--campus-primary)]"
                                      aria-hidden="true"
                                    />
                                    <div>
                                      <span className="font-semibold text-[var(--campus-dark)]">
                                        {m.name}
                                      </span>
                                      <span className="block text-[11px] text-[var(--campus-text-muted)]">
                                        {m.credential} · {m.organization}
                                      </span>
                                    </div>
                                    {m.linkedinUrl && (
                                      <a
                                        href={m.linkedinUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`View ${m.name} verified LinkedIn profile`}
                                        className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded border border-[var(--campus-border)] bg-[var(--campus-surface)] text-[var(--campus-primary)] hover:bg-[var(--campus-secondary)]"
                                      >
                                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                      </a>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}

export default function AcademicsPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-[1280px] p-8">Loading curriculum...</div>}>
      <AcademicsExplorerInner />
    </Suspense>
  );
}
