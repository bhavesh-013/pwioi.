"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Award,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  ShieldAlert,
  Upload,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import {
  DEMO_SESSIONS,
  usePhase2Store,
  type DemoRoleId,
} from "@/components/Phase2StoreProvider";
import { CampusBadge } from "@/components/CampusBadge";
import type { SubmissionKind, SubmissionStatus } from "@/types/pwioi";

type AccountTab = "profile" | "resources" | "my_club";
type StepNum = 1 | 2 | 3 | 4;

const DRAFT_STORAGE_KEY = "pwioi_club_upload_autodraft_v1";

function statusPillClasses(status: SubmissionStatus): string {
  switch (status) {
    case "Published":
    case "Approved":
      return "bg-[var(--status-success-bg)] text-[var(--status-success-fg)] border-[var(--status-success-border)]";
    case "Revision Requested":
      return "bg-[var(--status-warning-bg)] text-[var(--status-warning-fg)] border-[var(--status-warning-border)]";
    case "Rejected":
      return "bg-[var(--status-error-bg)] text-[var(--status-error-fg)] border-[var(--status-error-border)]";
    case "Submitted":
    case "In Review":
      return "bg-[var(--status-info-bg)] text-[var(--status-info-fg)] border-[var(--status-info-border)]";
    default:
      return "bg-[var(--campus-secondary)] text-[var(--campus-dark)] border-[var(--campus-border)]";
  }
}

export default function StudentAccountPage() {
  const { session, setSessionById, submissions, clubs, publishedEvents, upsertSubmission } =
    usePhase2Store();

  const [activeTab, setActiveTab] = useState<AccountTab>("profile");
  const [step, setStep] = useState<StepNum>(1);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);

  // Form state
  const [kind, setKind] = useState<SubmissionKind>("Event & Recap");
  const [title, setTitle] = useState("");
  const [dateISO, setDateISO] = useState("2026-12-30");
  const [timeIST, setTimeIST] = useState("3:00 PM – 5:30 PM IST");
  const [venue, setVenue] = useState("");
  const [attendeeCount, setAttendeeCount] = useState("55");
  const [summary, setSummary] = useState("");
  const [nextMonthPlan, setNextMonthPlan] = useState("");
  const [proofUrl, setProofUrl] = useState("");
  const [galleryPhotos, setGalleryPhotos] = useState<
    { name: string; previewUrl: string; caption: string }[]
  >([]);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);
  const [draftSavedAt, setDraftSavedAt] = useState<string | null>(null);

  const assignedClub = useMemo(
    () => clubs.find((c) => c.id === session.assignedClubId),
    [clubs, session.assignedClubId]
  );

  // Reset tab if user switches to a regular student without Club President tag
  useEffect(() => {
    if (!session.isClubPresident && activeTab === "my_club") {
      setActiveTab("profile");
    }
  }, [activeTab, session.isClubPresident]);

  // Restore auto-saved draft on mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.title) setTitle(saved.title);
      if (saved.kind) setKind(saved.kind);
      if (saved.dateISO) setDateISO(saved.dateISO);
      if (saved.timeIST) setTimeIST(saved.timeIST);
      if (saved.venue) setVenue(saved.venue);
      if (saved.attendeeCount) setAttendeeCount(saved.attendeeCount);
      if (saved.summary) setSummary(saved.summary);
      if (saved.nextMonthPlan) setNextMonthPlan(saved.nextMonthPlan);
      if (saved.proofUrl) setProofUrl(saved.proofUrl);
      if (saved.savedAt) setDraftSavedAt(saved.savedAt);
    } catch {
      // Ignore corrupt draft
    }
  }, []);

  // Auto-save draft whenever fields change
  useEffect(() => {
    if (!session.isClubPresident) return;
    if (!title && !summary && !venue) return;
    const savedAt = new Date().toLocaleTimeString();
    try {
      window.localStorage.setItem(
        DRAFT_STORAGE_KEY,
        JSON.stringify({
          kind,
          title,
          dateISO,
          timeIST,
          venue,
          attendeeCount,
          summary,
          nextMonthPlan,
          proofUrl,
          savedAt,
        })
      );
      setDraftSavedAt(savedAt);
    } catch {
      // Ignore storage errors
    }
  }, [
    attendeeCount,
    dateISO,
    kind,
    nextMonthPlan,
    proofUrl,
    session.isClubPresident,
    summary,
    timeIST,
    title,
    venue,
  ]);

  const clubLeaderboardRank = useMemo(() => {
    if (!assignedClub) return null;
    const sorted = [...clubs].sort(
      (a, b) => b.semesterPoints - a.semesterPoints
    );
    return sorted.findIndex((c) => c.id === assignedClub.id) + 1;
  }, [assignedClub, clubs]);

  const mySubmissions = useMemo(() => {
    if (!assignedClub) return [];
    return submissions.filter((s) => s.clubId === assignedClub.id);
  }, [assignedClub, submissions]);

  const hostedContributions = useMemo(() => {
    if (!session.studentId) return [];
    return publishedEvents.filter(
      (e) => e.hostedByPresidentId === session.studentId
    );
  }, [publishedEvents, session.studentId]);

  const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    const errors: string[] = [];
    const accepted: { name: string; previewUrl: string; caption: string }[] =
      [];

    if (galleryPhotos.length + files.length > 15) {
      errors.push("Maximum 15 photographs allowed per event.");
    }

    for (const file of files.slice(0, 15 - galleryPhotos.length)) {
      if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
        errors.push(`${file.name}: Only JPEG, PNG, or WebP files accepted.`);
        continue;
      }
      if (file.size > 5 * 1024 * 1024) {
        errors.push(`${file.name}: Exceeds 5 MB file size limit.`);
        continue;
      }
      accepted.push({
        name: file.name,
        previewUrl:
          "https://ik.imagekit.io/s0kb1s3cx3/PWIOI/120A6698-min.JPG?updatedAt=1749630544169",
        caption: `${title || "Club activity"} — ${file.name.replace(/\.[^.]+$/, "")}`,
      });
    }

    if (errors.length > 0) {
      setFieldErrors((prev) => ({ ...prev, photos: errors.join(" ") }));
    } else {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next.photos;
        return next;
      });
    }

    if (accepted.length > 0) {
      setGalleryPhotos((prev) => [...prev, ...accepted]);
    }
  };

  const validateDetails = (): boolean => {
    const errs: Record<string, string> = {};
    if (title.trim().length < 5) {
      errs.title = "Enter a clear title (at least 5 characters).";
    }
    if (!dateISO) {
      errs.dateISO = "Select a valid date.";
    }
    if (venue.trim().length < 3) {
      errs.venue = "Enter the venue or campus room.";
    }
    const count = Number(attendeeCount);
    if (!Number.isFinite(count) || count < 1) {
      errs.attendeeCount = "Enter verified attendee count (minimum 1).";
    }
    if (summary.trim().length < 15) {
      errs.summary =
        "Provide a concise recap summary (at least 15 characters).";
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSaveOrSubmit = (targetStatus: "Draft" | "Submitted") => {
    if (!session.isClubPresident || !assignedClub) return;
    if (targetStatus === "Submitted" && !validateDetails()) {
      setStep(1);
      return;
    }

    const saved = upsertSubmission({
      id: editingId,
      kind,
      clubId: assignedClub.id,
      clubName: assignedClub.name,
      campus: assignedClub.campus,
      presidentId: session.studentId ?? session.id,
      presidentName: session.name,
      title: title.trim() || "Untitled Draft",
      dateISO,
      timeIST,
      venue: venue.trim() || "Campus Room",
      attendeeCount: Number(attendeeCount) || 0,
      summary: summary.trim(),
      nextMonthPlan: nextMonthPlan.trim() || undefined,
      coverImage:
        galleryPhotos[0]?.previewUrl ?? assignedClub.coverImage,
      galleryPhotos,
      proofUrl: proofUrl.trim() || undefined,
      targetStatus,
    });

    if (targetStatus === "Submitted") {
      try {
        window.localStorage.removeItem(DRAFT_STORAGE_KEY);
      } catch {
        // Ignore
      }
      setEditingId(undefined);
      setTitle("");
      setVenue("");
      setSummary("");
      setNextMonthPlan("");
      setProofUrl("");
      setGalleryPhotos([]);
      setStep(4);
      setFeedbackBanner(
        `Submitted "${saved.title}" for ${assignedClub.campus} admin review (ID: ${saved.id}).`
      );
    } else {
      setEditingId(saved.id);
      setFeedbackBanner(`Saved draft "${saved.title}".`);
    }
  };

  const loadForEdit = (id: string) => {
    const sub = mySubmissions.find((s) => s.id === id);
    if (!sub) return;
    setEditingId(sub.id);
    setKind(sub.kind);
    setTitle(sub.title);
    setDateISO(sub.dateISO);
    setTimeIST(sub.timeIST);
    setVenue(sub.venue);
    setAttendeeCount(String(sub.attendeeCount));
    setSummary(sub.summary);
    setNextMonthPlan(sub.nextMonthPlan ?? "");
    setProofUrl(sub.proofUrl ?? "");
    setGalleryPhotos(sub.galleryPhotos);
    setStep(1);
    setFeedbackBanner(`Loaded "${sub.title}" for editing.`);
  };

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
      {/* Prototype Notice & Role Switcher */}
      <div className="rounded-lg border border-[var(--status-info-border)] bg-[var(--status-info-bg)] p-4 text-sm text-[var(--status-info-fg)]">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-bold">
              Phase 2 Account Prototype (Frontend Simulation)
            </p>
            <p className="text-xs">
              Real production authentication lives on{" "}
              <a
                href={SITE_CONFIG.studentLoginExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline"
              >
                app.pwioi.club
              </a>
              . Switch demo role below to verify that{" "}
              <strong>My Club / Club Uploads</strong> appears inside the
              student account only when the <code>Club President</code> tag is
              assigned.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="demo-role-select" className="text-xs font-semibold">
              Demo Session:
            </label>
            <select
              id="demo-role-select"
              value={session.id}
              onChange={(e) => setSessionById(e.target.value as DemoRoleId)}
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

      {/* Account Header */}
      <header className="mt-6 flex flex-col gap-4 rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-[family-name:var(--font-jakarta)] text-2xl font-bold text-[var(--campus-dark)]">
              {session.name}
            </h1>
            {session.isClubPresident && (
              <span className="inline-flex items-center gap-1 rounded-md border border-[var(--status-success-border)] bg-[var(--status-success-bg)] px-2.5 py-0.5 text-xs font-bold text-[var(--status-success-fg)]">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                Club President
              </span>
            )}
            {session.assignedCampus && (
              <CampusBadge campus={session.assignedCampus} />
            )}
          </div>
          <p className="mt-1 text-sm text-[var(--campus-text-muted)]">
            {session.role}
            {session.school ? ` · ${session.school}` : ""}
            {session.batch ? ` · ${session.batch}` : ""}
            {assignedClub ? ` · ${assignedClub.name}` : ""}
          </p>
        </div>

        {session.role !== "Student" && (
          <Link
            href="/dashboard/admin"
            className="inline-flex min-h-[44px] items-center rounded-md bg-[var(--campus-primary)] px-4 py-2 text-sm font-semibold text-white"
          >
            Open Admin Review Queue
          </Link>
        )}
      </header>

      {/* In-Account Tabs (NO separate Club President Dashboard) */}
      <div
        role="tablist"
        aria-label="Student account sections"
        className="mt-6 flex flex-wrap gap-2 border-b border-[var(--campus-border)] pb-3"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "profile"}
          onClick={() => setActiveTab("profile")}
          className={`min-h-[44px] rounded-md px-4 py-2 text-sm font-semibold ${
            activeTab === "profile"
              ? "bg-[var(--campus-primary)] text-white"
              : "border border-[var(--campus-border)] bg-[var(--campus-surface)] text-[var(--campus-dark)]"
          }`}
        >
          Student Profile
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "resources"}
          onClick={() => setActiveTab("resources")}
          className={`min-h-[44px] rounded-md px-4 py-2 text-sm font-semibold ${
            activeTab === "resources"
              ? "bg-[var(--campus-primary)] text-white"
              : "border border-[var(--campus-border)] bg-[var(--campus-surface)] text-[var(--campus-dark)]"
          }`}
        >
          Student Resources &amp; Attendance
        </button>
        {session.isClubPresident && (
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "my_club"}
            onClick={() => setActiveTab("my_club")}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold ${
              activeTab === "my_club"
                ? "bg-[var(--campus-primary)] text-white"
                : "border border-[var(--campus-border)] bg-[var(--campus-surface)] text-[var(--campus-dark)]"
            }`}
          >
            <Upload className="h-4 w-4" aria-hidden="true" />
            <span>My Club / Club Uploads</span>
          </button>
        )}
      </div>

      {/* Tab 1: Student Profile */}
      {activeTab === "profile" && (
        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-6">
            <h2 className="font-[family-name:var(--font-jakarta)] text-lg font-bold text-[var(--campus-dark)]">
              Account Identity &amp; Permissions
            </h2>
            <p className="mt-2 text-sm text-[var(--campus-text-muted)]">
              {session.isClubPresident
                ? `Your account carries the verified Club President tag for ${assignedClub?.name}. Every approved event or work log automatically updates your leadership portfolio below.`
                : "Your account does not carry the Club President tag, so Club Uploads remains hidden (HTTP 403 enforced server-side on POST /api/clubs/submissions in production)."}
            </p>
            {!session.isClubPresident && session.role === "Student" && (
              <div className="mt-4 flex items-start gap-2 rounded-md border border-[var(--campus-border)] bg-[var(--campus-bg)] p-3 text-xs text-[var(--campus-text-muted)]">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[var(--campus-primary)]" aria-hidden="true" />
                <span>
                  Switch the Demo Session above to a{" "}
                  <strong>Club President</strong> profile to inspect the
                  in-account upload flow.
                </span>
              </div>
            )}
          </div>

          <div className="rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-6">
            <h2 className="font-[family-name:var(--font-jakarta)] text-lg font-bold text-[var(--campus-dark)]">
              Hosted Events &amp; Leadership Contributions
            </h2>
            {hostedContributions.length === 0 ? (
              <p className="mt-2 text-sm text-[var(--campus-text-muted)]">
                No approved hosted events recorded on this profile yet.
              </p>
            ) : (
              <ul className="mt-3 divide-y divide-[var(--campus-border-subtle)] text-sm">
                {hostedContributions.map((ev) => (
                  <li key={ev.id} className="py-2.5">
                    <Link
                      href={`/events/${ev.slug}`}
                      className="font-semibold text-[var(--campus-dark)] hover:underline"
                    >
                      {ev.title}
                    </Link>
                    <p className="text-xs text-[var(--campus-text-muted)]">
                      {ev.dateISO} · {ev.clubName}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {/* Tab 2: Student Resources (Relocated Attendance Portal) */}
      {activeTab === "resources" && (
        <section className="mt-6 rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-6">
          <h2 className="font-[family-name:var(--font-jakarta)] text-lg font-bold text-[var(--campus-dark)]">
            Authenticated Student Services
          </h2>
          <p className="mt-2 text-sm text-[var(--campus-text-muted)]">
            Per PRD §3.1, the broken public <code>/attendance</code> redirect was
            removed from public navigation and relocated inside Student Login.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={SITE_CONFIG.studentLoginExternalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--campus-primary)] px-4 py-2 text-sm font-semibold text-white"
            >
              <span>Open Official Attendance &amp; LMS Portal</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/holidays"
              className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--campus-border)] px-4 py-2 text-sm font-semibold text-[var(--campus-dark)]"
            >
              2026 Holiday Calendar
            </Link>
          </div>
        </section>
      )}

      {/* Tab 3: My Club / Club Uploads (Only for Club President tag) */}
      {activeTab === "my_club" && session.isClubPresident && assignedClub && (
        <div className="mt-6 space-y-8">
          {/* Summary Header */}
          <dl className="grid grid-cols-2 gap-4 rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-5 sm:grid-cols-4">
            <div>
              <dt className="text-xs text-[var(--campus-text-muted)]">
                Leaderboard Rank
              </dt>
              <dd className="mt-1 font-[family-name:var(--font-jakarta)] text-2xl font-bold text-[var(--campus-dark)]">
                #{clubLeaderboardRank}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--campus-text-muted)]">
                Approved Events
              </dt>
              <dd className="mt-1 font-[family-name:var(--font-jakarta)] text-2xl font-bold text-[var(--campus-dark)]">
                {assignedClub.approvedEventsCount}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--campus-text-muted)]">
                Semester Points
              </dt>
              <dd className="mt-1 font-[family-name:var(--font-jakarta)] text-2xl font-bold text-[var(--campus-primary)]">
                {assignedClub.semesterPoints}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--campus-text-muted)]">
                Pending / Revision
              </dt>
              <dd className="mt-1 font-[family-name:var(--font-jakarta)] text-2xl font-bold text-[var(--campus-dark)]">
                {
                  mySubmissions.filter((s) =>
                    ["Submitted", "In Review", "Revision Requested"].includes(
                      s.status
                    )
                  ).length
                }
              </dd>
            </div>
          </dl>

          {feedbackBanner && (
            <div
              role="status"
              className="flex items-center justify-between gap-3 rounded-lg border border-[var(--status-success-border)] bg-[var(--status-success-bg)] px-4 py-3 text-sm font-medium text-[var(--status-success-fg)]"
            >
              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                {feedbackBanner}
              </span>
              <Link href="/dashboard/admin" className="font-bold underline">
                Review in Admin Queue →
              </Link>
            </div>
          )}

          {/* 4-Step Submission Flow */}
          <section className="rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-[var(--campus-dark)]">
                {editingId ? "Edit Club Submission" : "Submit Event Recap or Monthly Work Log"}
              </h2>
              {draftSavedAt && (
                <span className="text-xs text-[var(--campus-text-muted)]">
                  Draft auto-saved at {draftSavedAt}
                </span>
              )}
            </div>

            {/* Stepper Indicator */}
            <ol className="mt-4 grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
              {[
                { num: 1 as StepNum, label: "1. Event Details" },
                { num: 2 as StepNum, label: "2. Photos & Proof" },
                { num: 3 as StepNum, label: "3. Preview" },
                { num: 4 as StepNum, label: "4. Submitted" },
              ].map((s) => (
                <li key={s.num}>
                  <button
                    type="button"
                    onClick={() => setStep(s.num)}
                    className={`min-h-[44px] w-full rounded-md border px-3 py-2 text-left font-semibold ${
                      step === s.num
                        ? "border-[var(--campus-primary)] bg-[var(--campus-primary)] text-white"
                        : "border-[var(--campus-border)] bg-[var(--campus-bg)] text-[var(--campus-dark)]"
                    }`}
                  >
                    {s.label}
                  </button>
                </li>
              ))}
            </ol>

            {/* Step 1: Details */}
            {step === 1 && (
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="sub-kind"
                    className="block text-xs font-semibold text-[var(--campus-dark)]"
                  >
                    Submission Type
                  </label>
                  <select
                    id="sub-kind"
                    value={kind}
                    onChange={(e) => setKind(e.target.value as SubmissionKind)}
                    className="mt-1 min-h-[44px] w-full rounded-md border border-[var(--campus-border)] bg-[var(--campus-bg)] px-3 text-sm"
                  >
                    <option value="Event & Recap">Event &amp; Recap (+50 pts)</option>
                    <option value="Monthly Work Log">
                      Monthly Work Log (+30 pts)
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="sub-title"
                    className="block text-xs font-semibold text-[var(--campus-dark)]"
                  >
                    Title *
                  </label>
                  <input
                    id="sub-title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Full-Stack Testing Workshop"
                    className="mt-1 min-h-[44px] w-full rounded-md border border-[var(--campus-border)] bg-[var(--campus-bg)] px-3 text-sm"
                  />
                  {fieldErrors.title && (
                    <p className="mt-1 text-xs text-[var(--status-error-fg)]">
                      {fieldErrors.title}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="sub-date"
                    className="block text-xs font-semibold text-[var(--campus-dark)]"
                  >
                    Date *
                  </label>
                  <input
                    id="sub-date"
                    type="date"
                    value={dateISO}
                    onChange={(e) => setDateISO(e.target.value)}
                    className="mt-1 min-h-[44px] w-full rounded-md border border-[var(--campus-border)] bg-[var(--campus-bg)] px-3 text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="sub-time"
                    className="block text-xs font-semibold text-[var(--campus-dark)]"
                  >
                    Time (IST)
                  </label>
                  <input
                    id="sub-time"
                    type="text"
                    value={timeIST}
                    onChange={(e) => setTimeIST(e.target.value)}
                    className="mt-1 min-h-[44px] w-full rounded-md border border-[var(--campus-border)] bg-[var(--campus-bg)] px-3 text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="sub-venue"
                    className="block text-xs font-semibold text-[var(--campus-dark)]"
                  >
                    Venue *
                  </label>
                  <input
                    id="sub-venue"
                    type="text"
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    placeholder="e.g., Innovation Hall, Bengaluru"
                    className="mt-1 min-h-[44px] w-full rounded-md border border-[var(--campus-border)] bg-[var(--campus-bg)] px-3 text-sm"
                  />
                  {fieldErrors.venue && (
                    <p className="mt-1 text-xs text-[var(--status-error-fg)]">
                      {fieldErrors.venue}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="sub-attendees"
                    className="block text-xs font-semibold text-[var(--campus-dark)]"
                  >
                    Verified Attendee Count *
                  </label>
                  <input
                    id="sub-attendees"
                    type="number"
                    min={1}
                    value={attendeeCount}
                    onChange={(e) => setAttendeeCount(e.target.value)}
                    className="mt-1 min-h-[44px] w-full rounded-md border border-[var(--campus-border)] bg-[var(--campus-bg)] px-3 text-sm"
                  />
                  {fieldErrors.attendeeCount && (
                    <p className="mt-1 text-xs text-[var(--status-error-fg)]">
                      {fieldErrors.attendeeCount}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="sub-summary"
                    className="block text-xs font-semibold text-[var(--campus-dark)]"
                  >
                    Activities &amp; Recap Summary *
                  </label>
                  <textarea
                    id="sub-summary"
                    rows={3}
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="Summarize what happened, outcomes achieved, and student participation..."
                    className="mt-1 w-full rounded-md border border-[var(--campus-border)] bg-[var(--campus-bg)] p-3 text-sm"
                  />
                  {fieldErrors.summary && (
                    <p className="mt-1 text-xs text-[var(--status-error-fg)]">
                      {fieldErrors.summary}
                    </p>
                  )}
                </div>

                {kind === "Monthly Work Log" && (
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="sub-next-plan"
                      className="block text-xs font-semibold text-[var(--campus-dark)]"
                    >
                      Next-Month Plan
                    </label>
                    <textarea
                      id="sub-next-plan"
                      rows={2}
                      value={nextMonthPlan}
                      onChange={(e) => setNextMonthPlan(e.target.value)}
                      className="mt-1 w-full rounded-md border border-[var(--campus-border)] bg-[var(--campus-bg)] p-3 text-sm"
                    />
                  </div>
                )}

                <div className="flex flex-wrap gap-3 sm:col-span-2">
                  <button
                    type="button"
                    onClick={() => handleSaveOrSubmit("Draft")}
                    className="min-h-[44px] rounded-md border border-[var(--campus-border)] bg-[var(--campus-bg)] px-4 py-2 text-sm font-semibold text-[var(--campus-dark)]"
                  >
                    Save Draft
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (validateDetails()) setStep(2);
                    }}
                    className="min-h-[44px] rounded-md bg-[var(--campus-primary)] px-4 py-2 text-sm font-semibold text-white"
                  >
                    Next: Upload Photos &amp; Proof
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Upload Photos & Proof */}
            {step === 2 && (
              <div className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="sub-photos"
                    className="block text-xs font-semibold text-[var(--campus-dark)]"
                  >
                    Gallery Photographs (JPEG/PNG/WebP · Max 5 MB each · Up to 15)
                  </label>
                  <input
                    id="sub-photos"
                    type="file"
                    multiple
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handlePhotoSelect}
                    className="mt-2 block w-full rounded-md border border-dashed border-[var(--campus-border)] bg-[var(--campus-bg)] p-4 text-sm"
                  />
                  {fieldErrors.photos && (
                    <p className="mt-1 text-xs text-[var(--status-error-fg)]">
                      {fieldErrors.photos}
                    </p>
                  )}
                </div>

                {galleryPhotos.length > 0 && (
                  <div className="grid gap-3 sm:grid-cols-3">
                    {galleryPhotos.map((ph, idx) => (
                      <div
                        key={`${ph.name}-${idx}`}
                        className="rounded border border-[var(--campus-border)] bg-[var(--campus-bg)] p-2 text-xs"
                      >
                        <img
                          src={ph.previewUrl}
                          alt={ph.caption}
                          className="aspect-[16/10] w-full rounded object-cover"
                        />
                        <p className="mt-1 truncate font-medium text-[var(--campus-dark)]">
                          {ph.name}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="sub-proof"
                    className="block text-xs font-semibold text-[var(--campus-dark)]"
                  >
                    External Attendance / Proof Drive Link (Optional)
                  </label>
                  <input
                    id="sub-proof"
                    type="url"
                    value={proofUrl}
                    onChange={(e) => setProofUrl(e.target.value)}
                    placeholder="https://drive.google.com/..."
                    className="mt-1 min-h-[44px] w-full rounded-md border border-[var(--campus-border)] bg-[var(--campus-bg)] px-3 text-sm"
                  />
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="min-h-[44px] rounded-md border border-[var(--campus-border)] px-4 py-2 text-sm font-semibold text-[var(--campus-dark)]"
                  >
                    Back to Details
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="min-h-[44px] rounded-md bg-[var(--campus-primary)] px-4 py-2 text-sm font-semibold text-white"
                  >
                    Next: Preview Submission
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Preview */}
            {step === 3 && (
              <div className="mt-6 space-y-4">
                <div className="rounded-lg border border-[var(--campus-border)] bg-[var(--campus-bg)] p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <CampusBadge campus={assignedClub.campus} />
                    <span className="text-xs font-semibold text-[var(--campus-text-muted)]">
                      {kind} · {assignedClub.name}
                    </span>
                  </div>
                  <h3 className="mt-2 font-[family-name:var(--font-jakarta)] text-xl font-bold text-[var(--campus-dark)]">
                    {title || "(Untitled)"}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--campus-text-muted)]">
                    {dateISO} · {timeIST} · {venue} · {attendeeCount} attendees
                  </p>
                  <p className="mt-3 text-sm text-[var(--campus-text)]">
                    {summary}
                  </p>
                  <p className="mt-2 text-xs text-[var(--campus-text-muted)]">
                    Attached photos: {galleryPhotos.length}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="min-h-[44px] rounded-md border border-[var(--campus-border)] px-4 py-2 text-sm font-semibold text-[var(--campus-dark)]"
                  >
                    Back to Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSaveOrSubmit("Draft")}
                    className="min-h-[44px] rounded-md border border-[var(--campus-border)] bg-[var(--campus-bg)] px-4 py-2 text-sm font-semibold text-[var(--campus-dark)]"
                  >
                    Save as Draft
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSaveOrSubmit("Submitted")}
                    className="min-h-[44px] rounded-md bg-[var(--campus-primary)] px-5 py-2 text-sm font-semibold text-white"
                  >
                    Submit for Approval
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Submitted Confirmation */}
            {step === 4 && (
              <div className="mt-6 rounded-lg border border-[var(--status-success-border)] bg-[var(--status-success-bg)] p-5 text-[var(--status-success-fg)]">
                <h3 className="font-[family-name:var(--font-jakarta)] text-lg font-bold">
                  Submission Queued for Admin Review
                </h3>
                <p className="mt-1 text-sm">
                  Your submission is now tracked in the Submissions History
                  table below. Once approved by your campus admin, it publishes
                  automatically to your Profile, Events, Campus Life, Gallery,
                  and Leaderboard.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="min-h-[44px] rounded-md bg-[var(--status-success-fg)] px-4 py-2 text-sm font-semibold text-white"
                  >
                    Create Another Submission
                  </button>
                  <Link
                    href="/dashboard/admin"
                    className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--status-success-fg)] px-4 py-2 text-sm font-semibold"
                  >
                    Simulate Admin Approval →
                  </Link>
                </div>
              </div>
            )}
          </section>

          {/* Submissions History Table */}
          <section className="rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-6">
            <h2 className="flex items-center gap-2 font-[family-name:var(--font-jakarta)] text-xl font-bold text-[var(--campus-dark)]">
              <FileCheck2 className="h-5 w-5 text-[var(--campus-primary)]" aria-hidden="true" />
              <span>Submission History &amp; Admin Feedback</span>
            </h2>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[var(--campus-border)] bg-[var(--campus-bg)] text-xs uppercase text-[var(--campus-text-muted)]">
                  <tr>
                    <th className="px-3 py-2.5">Submission</th>
                    <th className="px-3 py-2.5">Type</th>
                    <th className="px-3 py-2.5">Status</th>
                    <th className="px-3 py-2.5">Admin Feedback</th>
                    <th className="px-3 py-2.5">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--campus-border-subtle)]">
                  {mySubmissions.map((sub) => (
                    <tr key={sub.id}>
                      <td className="px-3 py-3">
                        <p className="font-semibold text-[var(--campus-dark)]">
                          {sub.title}
                        </p>
                        <p className="text-xs text-[var(--campus-text-muted)]">
                          {sub.dateISO} · {sub.attendeeCount} attendees
                        </p>
                      </td>
                      <td className="px-3 py-3 text-xs">{sub.kind}</td>
                      <td className="px-3 py-3">
                        <span
                          className={`inline-block rounded border px-2 py-0.5 text-xs font-semibold ${statusPillClasses(
                            sub.status
                          )}`}
                        >
                          {sub.status}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-xs text-[var(--campus-text-muted)]">
                        {sub.adminFeedback ?? "—"}
                      </td>
                      <td className="px-3 py-3">
                        {["Draft", "Revision Requested"].includes(sub.status) ? (
                          <button
                            type="button"
                            onClick={() => loadForEdit(sub.id)}
                            className="min-h-[36px] rounded border border-[var(--campus-border)] px-3 py-1 text-xs font-semibold text-[var(--campus-dark)] hover:bg-[var(--campus-bg)]"
                          >
                            Edit &amp; Resubmit
                          </button>
                        ) : (
                          <span className="text-xs text-[var(--campus-text-muted)]">
                            Tracked
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
