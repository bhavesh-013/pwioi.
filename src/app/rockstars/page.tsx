"use client";

import React, { useMemo, useState } from "react";
import {
  Download,
  ExternalLink,
  FileText,
  Printer,
  Search,
  X,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { useCampus } from "@/components/CampusProvider";
import { CampusBadge } from "@/components/CampusBadge";
import {
  buildPlacementCsv,
  getConsentedStudents,
  getCoreSkillsets,
  getPlacementStats,
  getProjects,
  getStartups,
} from "@/services/pwioiService";
import type { BatchShort, PlacementStatus, SchoolId } from "@/types/pwioi";

type SubView = "Students" | "Projects" | "Startups" | "Core Skillsets";

export default function RockstarsPage() {
  const { campus, setCampus } = useCampus();
  const [subview, setSubview] = useState<SubView>("Students");

  const [query, setQuery] = useState("");
  const [school, setSchool] = useState<SchoolId | "all">("all");
  const [batch, setBatch] = useState<BatchShort | "all">("all");
  const [status, setStatus] = useState<PlacementStatus | "all">("all");
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  const stats = getPlacementStats();

  const students = useMemo(() => {
    return getConsentedStudents({
      campus,
      school,
      batch,
      status,
      query,
    });
  }, [batch, campus, query, school, status]);

  const projects = useMemo(() => getProjects(campus), [campus]);
  const startups = useMemo(() => getStartups(campus), [campus]);
  const skillsets = useMemo(() => getCoreSkillsets(school), [school]);

  const activeFilters: { label: string; clear: () => void }[] = [];
  if (campus !== "all") {
    activeFilters.push({
      label: `Campus: ${campus}`,
      clear: () => setCampus("all"),
    });
  }
  if (school !== "all") {
    activeFilters.push({
      label: `School: ${school}`,
      clear: () => setSchool("all"),
    });
  }
  if (batch !== "all") {
    activeFilters.push({
      label: `Batch: ${batch}`,
      clear: () => setBatch("all"),
    });
  }
  if (status !== "all") {
    activeFilters.push({
      label: `Status: ${status}`,
      clear: () => setStatus("all"),
    });
  }
  if (query.trim()) {
    activeFilters.push({
      label: `Search: "${query.trim()}"`,
      clear: () => setQuery(""),
    });
  }

  const resetAllFilters = () => {
    setCampus("all");
    setSchool("all");
    setBatch("all");
    setStatus("all");
    setQuery("");
  };

  const handleDownloadCsv = () => {
    const csv = buildPlacementCsv(students);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `pwioi-placement-report-${campus}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setDownloadNotice(
      `Downloaded CSV report (${students.length} consented student rows · ${stats.lastUpdated}).`
    );
  };

  const subviews: SubView[] = [
    "Students",
    "Projects",
    "Startups",
    "Core Skillsets",
  ];

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
      {/* Header & Official Placement Stats */}
      <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <span className="inline-block rounded bg-[var(--campus-secondary)] px-2.5 py-1 text-xs font-semibold text-[var(--campus-dark)]">
            Verified Student Outcomes &amp; Talent Directory
          </span>
          <h1 className="mt-3 font-[family-name:var(--font-jakarta)] text-[28px] font-bold leading-tight text-[var(--campus-dark)] sm:text-[40px]">
            {SITE_CONFIG.showcaseLabel}
          </h1>
          <p className="mt-2 text-[15px] text-[var(--campus-text-muted)]">
            Consented student profiles, internships, full-time placements,
            projects, and startups across Bengaluru, Noida, Pune, and Lucknow.
          </p>
        </div>

        {/* Downloadable Placement Reports Sheet */}
        <div className="rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-4">
          <p className="text-xs font-semibold text-[var(--campus-dark)]">
            Placement Reports Sheet
          </p>
          <p className="mt-0.5 text-xs text-[var(--campus-text-muted)]">
            Last updated: {stats.lastUpdated}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleDownloadCsv}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--campus-primary)] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[var(--campus-primary-hover)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CSV Sheet</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[var(--campus-border)] bg-[var(--campus-bg)] px-3.5 py-2 text-xs font-semibold text-[var(--campus-dark)] hover:bg-[var(--campus-secondary)]"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Print / PDF Summary</span>
            </button>
          </div>
          {downloadNotice && (
            <p
              role="status"
              className="mt-2 text-xs font-medium text-[var(--status-success-fg)]"
            >
              {downloadNotice}
            </p>
          )}
        </div>
      </header>

      {/* Headline Placement Stats Bar */}
      <section aria-label="Placement statistics" className="mt-8">
        <dl className="grid grid-cols-2 gap-4 rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-5 lg:grid-cols-4">
          <div>
            <dt className="text-xs font-medium text-[var(--campus-text-muted)]">
              Full-Time Placed
            </dt>
            <dd className="mt-1 font-[family-name:var(--font-jakarta)] text-2xl font-bold text-[var(--campus-dark)]">
              {stats.fullTimePlaced}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[var(--campus-text-muted)]">
              Active Internships
            </dt>
            <dd className="mt-1 font-[family-name:var(--font-jakarta)] text-2xl font-bold text-[var(--campus-dark)]">
              {stats.activeInternships}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[var(--campus-text-muted)]">
              Ready to Hire
            </dt>
            <dd className="mt-1 font-[family-name:var(--font-jakarta)] text-2xl font-bold text-[var(--campus-dark)]">
              {stats.readyToHire}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[var(--campus-text-muted)]">
              Hiring Partners
            </dt>
            <dd className="mt-1 font-[family-name:var(--font-jakarta)] text-2xl font-bold text-[var(--campus-dark)]">
              {stats.hiringPartnersCount}+
            </dd>
          </div>
        </dl>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--campus-text-muted)]">
          <span>
            <strong className="text-[var(--campus-dark)]">
              Sample Hiring Partners:
            </strong>{" "}
            {stats.hiringPartners.join(" · ")}
          </span>
          <span>{stats.medianSummaryLabel}</span>
        </div>
      </section>

      {/* Four Subviews */}
      <div
        role="tablist"
        aria-label="Showcase subviews"
        className="mt-8 flex flex-wrap gap-2 border-b border-[var(--campus-border)] pb-4"
      >
        {subviews.map((sv) => {
          const active = subview === sv;
          return (
            <button
              key={sv}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSubview(sv)}
              className={`min-h-[44px] rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                active
                  ? "bg-[var(--campus-primary)] text-white"
                  : "border border-[var(--campus-border)] bg-[var(--campus-surface)] text-[var(--campus-dark)] hover:bg-[var(--campus-secondary)]"
              }`}
            >
              {sv}
            </button>
          );
        })}
      </div>

      {/* Subview 1: Students */}
      {subview === "Students" && (
        <section className="mt-6">
          {/* Search & Multi-Facet Filters */}
          <div className="grid gap-3 rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-4 sm:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <label
                htmlFor="rockstars-search"
                className="block text-xs font-semibold text-[var(--campus-text-muted)]"
              >
                Search name, company, or skill
              </label>
              <div className="relative mt-1">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--campus-text-muted)]"
                  aria-hidden="true"
                />
                <input
                  id="rockstars-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g., TypeScript, Razorpay, Aarav"
                  className="min-h-[44px] w-full rounded-md border border-[var(--campus-border)] bg-[var(--campus-bg)] pl-9 pr-3 text-sm text-[var(--campus-dark)]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="rockstars-school"
                className="block text-xs font-semibold text-[var(--campus-text-muted)]"
              >
                School
              </label>
              <select
                id="rockstars-school"
                value={school}
                onChange={(e) => setSchool(e.target.value as SchoolId | "all")}
                className="mt-1 min-h-[44px] w-full rounded-md border border-[var(--campus-border)] bg-[var(--campus-bg)] px-3 text-sm text-[var(--campus-dark)]"
              >
                <option value="all">All Schools</option>
                <option value="SOT">School of Technology</option>
                <option value="SOM">School of Management</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="rockstars-batch"
                className="block text-xs font-semibold text-[var(--campus-text-muted)]"
              >
                Graduating Batch
              </label>
              <select
                id="rockstars-batch"
                value={batch}
                onChange={(e) => setBatch(e.target.value as BatchShort | "all")}
                className="mt-1 min-h-[44px] w-full rounded-md border border-[var(--campus-border)] bg-[var(--campus-bg)] px-3 text-sm text-[var(--campus-dark)]"
              >
                <option value="all">All Batches</option>
                <option value="Class of '27">Class of &apos;27</option>
                <option value="Class of '28">Class of &apos;28</option>
                <option value="Class of '29">Class of &apos;29</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="rockstars-status"
                className="block text-xs font-semibold text-[var(--campus-text-muted)]"
              >
                Status
              </label>
              <select
                id="rockstars-status"
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value as PlacementStatus | "all")
                }
                className="mt-1 min-h-[44px] w-full rounded-md border border-[var(--campus-border)] bg-[var(--campus-bg)] px-3 text-sm text-[var(--campus-dark)]"
              >
                <option value="all">All Statuses</option>
                <option value="Full-Time Placed">Full-Time Placed</option>
                <option value="Active Internship">Active Internship</option>
                <option value="Ready to Hire">Ready to Hire</option>
              </select>
            </div>
          </div>

          {/* Active Filter Pills */}
          {activeFilters.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {activeFilters.map((f) => (
                <button
                  key={f.label}
                  type="button"
                  onClick={f.clear}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[var(--campus-border)] bg-[var(--campus-secondary)] px-3 py-1 text-xs font-semibold text-[var(--campus-dark)]"
                >
                  <span>{f.label}</span>
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ))}
              <button
                type="button"
                onClick={resetAllFilters}
                className="min-h-[36px] px-2 text-xs font-semibold text-[var(--campus-primary)] underline"
              >
                Reset filters
              </button>
            </div>
          )}

          {/* Student Cards or Zero-Result State */}
          {students.length === 0 ? (
            <div className="mt-6 rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-8">
              <h2 className="font-[family-name:var(--font-jakarta)] text-lg font-bold text-[var(--campus-dark)]">
                No verified student profiles match these filters
              </h2>
              <p className="mt-1 text-sm text-[var(--campus-text-muted)]">
                Try broadening your search or clearing one of the active filters
                above.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-4 min-h-[44px] rounded-md bg-[var(--campus-primary)] px-4 py-2 text-sm font-semibold text-white"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {students.map((stu) => (
                <article
                  key={stu.id}
                  className="flex flex-col rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-5"
                >
                  <div className="flex items-start gap-4">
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
                        <span className="rounded border border-[var(--campus-border)] bg-[var(--campus-bg)] px-2 py-0.5 text-[11px] font-semibold text-[var(--campus-dark)]">
                          {stu.school} · {stu.batch}
                        </span>
                      </div>
                      <h2 className="mt-1.5 font-[family-name:var(--font-jakarta)] text-lg font-bold text-[var(--campus-dark)]">
                        {stu.name}
                      </h2>
                    </div>
                  </div>

                  <div className="mt-3">
                    <span
                      className={`inline-block rounded px-2.5 py-0.5 text-xs font-semibold ${
                        stu.status === "Full-Time Placed"
                          ? "bg-[var(--status-success-bg)] text-[var(--status-success-fg)]"
                          : stu.status === "Active Internship"
                          ? "bg-[var(--status-info-bg)] text-[var(--status-info-fg)]"
                          : "bg-[var(--campus-secondary)] text-[var(--campus-dark)]"
                      }`}
                    >
                      {stu.status}
                    </span>
                    {stu.company && stu.role && (
                      <p className="mt-1.5 text-sm font-semibold text-[var(--campus-dark)]">
                        {stu.role} · {stu.company}
                      </p>
                    )}
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {stu.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded border border-[var(--campus-border-subtle)] bg-[var(--campus-bg)] px-2 py-0.5 text-xs text-[var(--campus-dark)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Verified links — missing optional links strictly omitted */}
                  <div className="mt-auto flex flex-wrap gap-2 border-t border-[var(--campus-border-subtle)] pt-4 text-xs">
                    {stu.resumeUrl && (
                      <a
                        href={stu.resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1 rounded border border-[var(--campus-border)] px-2.5 py-1 font-semibold text-[var(--campus-dark)] hover:bg-[var(--campus-bg)]"
                      >
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Resume</span>
                      </a>
                    )}
                    {stu.githubUrl && (
                      <a
                        href={stu.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1 rounded border border-[var(--campus-border)] px-2.5 py-1 font-semibold text-[var(--campus-dark)] hover:bg-[var(--campus-bg)]"
                      >
                        <span>GitHub</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                    {stu.linkedinUrl && (
                      <a
                        href={stu.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1 rounded border border-[var(--campus-border)] px-2.5 py-1 font-semibold text-[var(--campus-dark)] hover:bg-[var(--campus-bg)]"
                      >
                        <span>LinkedIn</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                    {stu.kaggleUrl && (
                      <a
                        href={stu.kaggleUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1 rounded border border-[var(--campus-border)] px-2.5 py-1 font-semibold text-[var(--campus-dark)] hover:bg-[var(--campus-bg)]"
                      >
                        <span>Kaggle</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Subview 2: Projects */}
      {subview === "Projects" && (
        <section className="mt-6 grid gap-5 md:grid-cols-2">
          {projects.map((proj) => (
            <article
              key={proj.id}
              className="flex flex-col rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <CampusBadge campus={proj.campus} />
                <span className="rounded bg-[var(--campus-secondary)] px-2 py-0.5 text-xs font-semibold text-[var(--campus-dark)]">
                  {proj.type} Project · {proj.school}
                </span>
              </div>
              <h2 className="mt-3 font-[family-name:var(--font-jakarta)] text-xl font-bold text-[var(--campus-dark)]">
                {proj.title}
              </h2>
              <p className="mt-2 flex-1 text-sm text-[var(--campus-text-muted)]">
                {proj.summary}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {proj.techStack.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-[var(--campus-border-subtle)] bg-[var(--campus-bg)] px-2 py-0.5 text-xs text-[var(--campus-dark)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[var(--campus-border-subtle)] pt-3 text-xs">
                <span className="text-[var(--campus-text-muted)]">
                  Builders: {proj.builders.join(", ")}
                </span>
                <div className="flex gap-2">
                  {proj.repoUrl && (
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[var(--campus-primary)] underline"
                    >
                      Repository
                    </a>
                  )}
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[var(--campus-primary)] underline"
                    >
                      Demo
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </section>
      )}

      {/* Subview 3: Startups */}
      {subview === "Startups" && (
        <section className="mt-6 grid gap-5 md:grid-cols-2">
          {startups.map((st) => (
            <article
              key={st.id}
              className="flex flex-col rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <CampusBadge campus={st.campus} />
                <span className="rounded bg-[var(--status-success-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--status-success-fg)]">
                  {st.stage}
                </span>
              </div>
              <h2 className="mt-3 font-[family-name:var(--font-jakarta)] text-xl font-bold text-[var(--campus-dark)]">
                {st.name}
              </h2>
              <p className="mt-2 flex-1 text-sm text-[var(--campus-text-muted)]">
                {st.oneLiner}
              </p>
              <p className="mt-4 border-t border-[var(--campus-border-subtle)] pt-3 text-xs text-[var(--campus-dark)]">
                Founders: {st.founders.join(", ")} ({st.batch})
              </p>
            </article>
          ))}
        </section>
      )}

      {/* Subview 4: Core Skillsets */}
      {subview === "Core Skillsets" && (
        <section className="mt-6 grid gap-5 md:grid-cols-2">
          {skillsets.map((sk) => (
            <article
              key={sk.id}
              className="rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-5"
            >
              <div className="flex items-center justify-between">
                <span className="rounded bg-[var(--campus-secondary)] px-2.5 py-0.5 text-xs font-semibold text-[var(--campus-dark)]">
                  {sk.school}
                </span>
                <span className="text-xs font-semibold text-[var(--campus-text-muted)]">
                  {sk.verifiedStudentsCount} students trained
                </span>
              </div>
              <h2 className="mt-3 font-[family-name:var(--font-jakarta)] text-lg font-bold text-[var(--campus-dark)]">
                {sk.domain}
              </h2>
              <p className="mt-1.5 text-sm text-[var(--campus-text-muted)]">
                {sk.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {sk.keyTools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded border border-[var(--campus-border-subtle)] bg-[var(--campus-bg)] px-2 py-0.5 text-xs text-[var(--campus-dark)]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
