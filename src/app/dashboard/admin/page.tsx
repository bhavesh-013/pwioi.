"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Lock, ShieldAlert } from "lucide-react";
import {
  DEMO_SESSIONS,
  usePhase2Store,
  type DemoRoleId,
} from "@/components/Phase2StoreProvider";
import { CampusBadge } from "@/components/CampusBadge";
import type { CampusId } from "@/config/site";
import type { SubmissionStatus } from "@/types/pwioi";

export default function AdminApprovalQueuePage() {
  const { session, setSessionById, submissions, clubs, reviewSubmission } =
    usePhase2Store();

  const [campusFilter, setCampusFilter] = useState<CampusId>("all");
  const [statusFilter, setStatusFilter] = useState<SubmissionStatus | "all">(
    "all"
  );
  const [clubFilter, setClubFilter] = useState<string>("all");
  const [notesById, setNotesById] = useState<Record<string, string>>({});
  const [featureById, setFeatureById] = useState<Record<string, boolean>>({});
  const [banner, setBanner] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const isCampusLocked = session.role === "Campus Admin";
  const effectiveCampus: CampusId =
    isCampusLocked && session.assignedCampus
      ? session.assignedCampus
      : campusFilter;

  const visibleSubmissions = useMemo(() => {
    return submissions.filter((sub) => {
      if (effectiveCampus !== "all" && sub.campus !== effectiveCampus) {
        return false;
      }
      if (statusFilter !== "all" && sub.status !== statusFilter) {
        return false;
      }
      if (clubFilter !== "all" && sub.clubId !== clubFilter) {
        return false;
      }
      return true;
    });
  }, [clubFilter, effectiveCampus, statusFilter, submissions]);

  const handleDecision = (
    submissionId: string,
    action: "Approve" | "Request Revision" | "Reject"
  ) => {
    const result = reviewSubmission({
      submissionId,
      action,
      note: notesById[submissionId],
      featureOnHome: featureById[submissionId],
    });
    if (!result.ok) {
      setBanner({
        type: "error",
        text: result.error ?? "Action blocked.",
      });
      return;
    }
    setBanner({
      type: "success",
      text:
        action === "Approve"
          ? "Approved & Published across President Profile, Events, Campus Life, Gallery, and Club Leaderboard."
          : `Updated submission status (${action}).`,
    });
  };

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
      {/* Prototype Security Disclaimer */}
      <div className="rounded-lg border border-[var(--status-warning-border)] bg-[var(--status-warning-bg)] p-4 text-sm text-[var(--status-warning-fg)]">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-2.5">
            <Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-bold">
                Phase 2 Admin Queue Prototype (Frontend Demo Only)
              </p>
              <p className="text-xs">
                Frontend role switches do not constitute real security. In
                production, campus scope and approval mutations must be enforced
                server-side via authenticated tokens.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="admin-role-switch" className="text-xs font-semibold">
              Role:
            </label>
            <select
              id="admin-role-switch"
              value={session.id}
              onChange={(e) => {
                setSessionById(e.target.value as DemoRoleId);
                setBanner(null);
              }}
              className="min-h-[44px] rounded-md border border-[var(--campus-border)] bg-white px-3 py-1.5 text-xs font-semibold text-[var(--campus-dark)]"
            >
              {DEMO_SESSIONS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <header className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-[family-name:var(--font-jakarta)] text-[28px] font-bold text-[var(--campus-dark)] sm:text-[38px]">
            Admin Review &amp; Publishing Queue
          </h1>
          <p className="mt-1 text-sm text-[var(--campus-text-muted)]">
            Signed in as <strong className="text-[var(--campus-dark)]">{session.name}</strong> (
            {session.role}
            {session.assignedCampus ? ` · Scoped to ${session.assignedCampus}` : ""})
          </p>
        </div>

        <Link
          href="/leaderboard"
          className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--campus-border)] bg-[var(--campus-surface)] px-4 py-2 text-sm font-semibold text-[var(--campus-dark)]"
        >
          View Club Leaderboard →
        </Link>
      </header>

      {session.role === "Student" && (
        <div className="mt-6 flex items-start gap-3 rounded-lg border border-[var(--status-error-border)] bg-[var(--status-error-bg)] p-5 text-sm text-[var(--status-error-fg)]">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-bold">403 — Admin Role Required</p>
            <p className="mt-1 text-xs">
              Students cannot review or approve club submissions. Switch the
              Role selector above to Campus Admin or Global Admin to inspect the
              review workflow.
            </p>
          </div>
        </div>
      )}

      {banner && (
        <div
          role="status"
          className={`mt-6 flex items-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium ${
            banner.type === "success"
              ? "border-[var(--status-success-border)] bg-[var(--status-success-bg)] text-[var(--status-success-fg)]"
              : "border-[var(--status-error-border)] bg-[var(--status-error-bg)] text-[var(--status-error-fg)]"
          }`}
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{banner.text}</span>
        </div>
      )}

      {/* Queue Filters */}
      <div className="mt-6 grid gap-3 rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="admin-campus-filter"
            className="block text-xs font-semibold text-[var(--campus-text-muted)]"
          >
            Campus Scope
          </label>
          <select
            id="admin-campus-filter"
            value={effectiveCampus}
            disabled={isCampusLocked}
            onChange={(e) => setCampusFilter(e.target.value as CampusId)}
            className="mt-1 min-h-[44px] w-full rounded-md border border-[var(--campus-border)] bg-[var(--campus-bg)] px-3 text-sm disabled:opacity-70"
          >
            <option value="all">All 4 Campuses</option>
            <option value="bengaluru">Bengaluru</option>
            <option value="noida">Noida</option>
            <option value="pune">Pune</option>
            <option value="lucknow">Lucknow</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="admin-club-filter"
            className="block text-xs font-semibold text-[var(--campus-text-muted)]"
          >
            Club
          </label>
          <select
            id="admin-club-filter"
            value={clubFilter}
            onChange={(e) => setClubFilter(e.target.value)}
            className="mt-1 min-h-[44px] w-full rounded-md border border-[var(--campus-border)] bg-[var(--campus-bg)] px-3 text-sm"
          >
            <option value="all">All Clubs</option>
            {clubs.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.campus})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="admin-status-filter"
            className="block text-xs font-semibold text-[var(--campus-text-muted)]"
          >
            Status
          </label>
          <select
            id="admin-status-filter"
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as SubmissionStatus | "all")
            }
            className="mt-1 min-h-[44px] w-full rounded-md border border-[var(--campus-border)] bg-[var(--campus-bg)] px-3 text-sm"
          >
            <option value="all">All Statuses</option>
            <option value="Submitted">Submitted</option>
            <option value="In Review">In Review</option>
            <option value="Revision Requested">Revision Requested</option>
            <option value="Published">Published</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Submissions List */}
      <div className="mt-6 space-y-5">
        {visibleSubmissions.length === 0 ? (
          <div className="rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-6 text-sm text-[var(--campus-text-muted)]">
            No submissions match the selected filters.
          </div>
        ) : (
          visibleSubmissions.map((sub) => (
            <article
              key={sub.id}
              className="rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <CampusBadge campus={sub.campus} />
                    <span className="rounded border border-[var(--campus-border)] bg-[var(--campus-bg)] px-2 py-0.5 text-xs font-semibold text-[var(--campus-dark)]">
                      {sub.kind}
                    </span>
                    <span className="rounded bg-[var(--campus-secondary)] px-2 py-0.5 text-xs font-bold text-[var(--campus-dark)]">
                      {sub.status}
                    </span>
                  </div>
                  <h2 className="mt-2 font-[family-name:var(--font-jakarta)] text-xl font-bold text-[var(--campus-dark)]">
                    {sub.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-[var(--campus-text-muted)]">
                    {sub.clubName} · Submitted by {sub.presidentName} ·{" "}
                    {sub.dateISO} ({sub.attendeeCount} verified attendees)
                  </p>
                </div>

                {sub.proofUrl && (
                  <a
                    href={sub.proofUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center rounded-md border border-[var(--campus-border)] px-3 py-1.5 text-xs font-semibold text-[var(--campus-primary)] underline"
                  >
                    Inspect Attendance Proof
                  </a>
                )}
              </div>

              <p className="mt-3 text-sm text-[var(--campus-text)]">
                {sub.summary}
              </p>

              {sub.galleryPhotos.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {sub.galleryPhotos.map((ph, idx) => (
                    <img
                      key={`${ph.name}-${idx}`}
                      src={ph.previewUrl}
                      alt={ph.caption}
                      className="h-16 w-24 rounded border border-[var(--campus-border)] object-cover"
                    />
                  ))}
                </div>
              )}

              {/* Audit Trail */}
              <div className="mt-4 rounded-md border border-[var(--campus-border-subtle)] bg-[var(--campus-bg)] p-3">
                <p className="text-xs font-bold text-[var(--campus-dark)]">
                  Approval Audit History
                </p>
                <ul className="mt-1.5 space-y-1 text-xs text-[var(--campus-text-muted)]">
                  {sub.auditTrail.map((entry) => (
                    <li key={entry.id}>
                      {entry.oldState} → <strong>{entry.newState}</strong> by{" "}
                      {entry.actorRole} ({entry.timestamp.slice(0, 16)})
                      {entry.note ? ` — "${entry.note}"` : ""}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Admin Action Controls */}
              {session.role !== "Student" && sub.status !== "Published" && (
                <div className="mt-4 space-y-3 border-t border-[var(--campus-border-subtle)] pt-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor={`note-${sub.id}`}
                        className="block text-xs font-semibold text-[var(--campus-dark)]"
                      >
                        Reviewer Feedback / Rejection Reason (≥ 10 chars for Revision/Reject)
                      </label>
                      <input
                        id={`note-${sub.id}`}
                        type="text"
                        value={notesById[sub.id] ?? ""}
                        onChange={(e) =>
                          setNotesById((prev) => ({
                            ...prev,
                            [sub.id]: e.target.value,
                          }))
                        }
                        placeholder="Enter clear guidance for the club president..."
                        className="mt-1 min-h-[44px] w-full rounded-md border border-[var(--campus-border)] bg-[var(--campus-bg)] px-3 text-sm"
                      />
                    </div>

                    <div className="flex items-end">
                      <label className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[var(--campus-dark)]">
                        <input
                          type="checkbox"
                          checked={Boolean(featureById[sub.id])}
                          onChange={(e) =>
                            setFeatureById((prev) => ({
                              ...prev,
                              [sub.id]: e.target.checked,
                            }))
                          }
                          className="h-4 w-4"
                        />
                        <span>Feature on Homepage</span>
                      </label>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleDecision(sub.id, "Approve")}
                      className="min-h-[44px] rounded-md bg-[var(--status-success-fg)] px-4 py-2 text-xs font-semibold text-white"
                    >
                      Approve &amp; Publish (5-Surface Fan-Out)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDecision(sub.id, "Request Revision")}
                      className="min-h-[44px] rounded-md border border-[var(--status-warning-border)] bg-[var(--status-warning-bg)] px-4 py-2 text-xs font-semibold text-[var(--status-warning-fg)]"
                    >
                      Request Revision
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDecision(sub.id, "Reject")}
                      className="min-h-[44px] rounded-md border border-[var(--status-error-border)] bg-[var(--status-error-bg)] px-4 py-2 text-xs font-semibold text-[var(--status-error-fg)]"
                    >
                      Reject (0 pts)
                    </button>
                  </div>
                </div>
              )}
            </article>
          ))
        )}
      </div>
    </div>
  );
}
