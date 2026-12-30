"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { CityCampusId } from "@/config/site";
import {
  CLUBS_DATA,
  EVENTS_DATA,
  GALLERY_DATA,
  INITIAL_SUBMISSIONS,
} from "@/data/mockData";
import type {
  ClubEvent,
  ClubProfile,
  ClubSubmission,
  GalleryItem,
  SubmissionKind,
  SubmissionStatus,
} from "@/types/pwioi";

/**
 * Frontend prototype state store for Phase 2 workflows (Club President uploads,
 * Admin Approval Queue, and 5-surface fan-out).
 * Clearly labelled as a non-production prototype — real RBAC must live server-side.
 */

export type DemoRoleId =
  | "student_regular"
  | "president_blr"
  | "president_noida"
  | "admin_blr"
  | "admin_lucknow"
  | "admin_global";

export interface DemoUserSession {
  id: DemoRoleId;
  label: string;
  studentId?: string;
  name: string;
  role: "Student" | "Campus Admin" | "Global Admin";
  isClubPresident: boolean;
  assignedClubId?: string;
  assignedCampus?: CityCampusId;
  batch?: string;
  school?: "SOT" | "SOM";
}

export const DEMO_SESSIONS: DemoUserSession[] = [
  {
    id: "president_blr",
    label: "Club President — Aarav Deshpande (Bengaluru · TOPs)",
    studentId: "stu-blr-aarav",
    name: "Aarav Deshpande",
    role: "Student",
    isClubPresident: true,
    assignedClubId: "club-blr-tops",
    assignedCampus: "bengaluru",
    batch: "Class of '27",
    school: "SOT",
  },
  {
    id: "president_noida",
    label: "Club President — Rishabh Malhotra (Noida · Tech & AI Guild)",
    studentId: "stu-noi-rishabh",
    name: "Rishabh Malhotra",
    role: "Student",
    isClubPresident: true,
    assignedClubId: "club-noida-tops",
    assignedCampus: "noida",
    batch: "Class of '28",
    school: "SOT",
  },
  {
    id: "student_regular",
    label: "Regular Student — Ananya Kulkarni (No Club President tag)",
    studentId: "stu-reg-ananya",
    name: "Ananya Kulkarni",
    role: "Student",
    isClubPresident: false,
    assignedCampus: "pune",
    batch: "Class of '29",
    school: "SOM",
  },
  {
    id: "admin_blr",
    label: "Campus Admin — Bengaluru Only",
    name: "Bengaluru Campus Ops",
    role: "Campus Admin",
    isClubPresident: false,
    assignedCampus: "bengaluru",
  },
  {
    id: "admin_lucknow",
    label: "Campus Admin — Lucknow Only",
    name: "Lucknow Campus Ops",
    role: "Campus Admin",
    isClubPresident: false,
    assignedCampus: "lucknow",
  },
  {
    id: "admin_global",
    label: "Global Admin — All 4 Campuses",
    name: "PWIOI Central Ops",
    role: "Global Admin",
    isClubPresident: false,
  },
];

interface Phase2StoreContextValue {
  session: DemoUserSession;
  setSessionById: (id: DemoRoleId) => void;
  submissions: ClubSubmission[];
  publishedEvents: ClubEvent[];
  publishedGallery: GalleryItem[];
  clubs: ClubProfile[];
  upsertSubmission: (
    payload: Omit<
      ClubSubmission,
      "id" | "updatedAt" | "auditTrail" | "status"
    > & { id?: string; targetStatus: "Draft" | "Submitted" }
  ) => ClubSubmission;
  reviewSubmission: (params: {
    submissionId: string;
    action: "Approve" | "Request Revision" | "Reject";
    note?: string;
    featureOnHome?: boolean;
  }) => { ok: boolean; error?: string };
}

const STORAGE_KEY = "pwioi_phase2_prototype_v1";

const Phase2StoreContext = createContext<Phase2StoreContextValue>({
  session: DEMO_SESSIONS[0],
  setSessionById: () => {},
  submissions: INITIAL_SUBMISSIONS,
  publishedEvents: EVENTS_DATA,
  publishedGallery: GALLERY_DATA,
  clubs: CLUBS_DATA,
  upsertSubmission: () => INITIAL_SUBMISSIONS[0],
  reviewSubmission: () => ({ ok: false, error: "Not initialized" }),
});

export function Phase2StoreProvider({ children }: { children: React.ReactNode }) {
  const [sessionId, setSessionId] = useState<DemoRoleId>("president_blr");
  const [submissions, setSubmissions] = useState<ClubSubmission[]>(INITIAL_SUBMISSIONS);
  const [publishedEvents, setPublishedEvents] = useState<ClubEvent[]>(EVENTS_DATA);
  const [publishedGallery, setPublishedGallery] = useState<GalleryItem[]>(GALLERY_DATA);
  const [clubs, setClubs] = useState<ClubProfile[]>(CLUBS_DATA);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as {
        sessionId?: DemoRoleId;
        submissions?: ClubSubmission[];
        publishedEvents?: ClubEvent[];
        publishedGallery?: GalleryItem[];
        clubs?: ClubProfile[];
      };
      if (parsed.sessionId) setSessionId(parsed.sessionId);
      if (parsed.submissions) setSubmissions(parsed.submissions);
      if (parsed.publishedEvents) setPublishedEvents(parsed.publishedEvents);
      if (parsed.publishedGallery) setPublishedGallery(parsed.publishedGallery);
      if (parsed.clubs) setClubs(parsed.clubs);
    } catch {
      // Ignore corrupt prototype storage
    }
  }, []);

  const persist = useCallback(
    (next: {
      sessionId?: DemoRoleId;
      submissions?: ClubSubmission[];
      publishedEvents?: ClubEvent[];
      publishedGallery?: GalleryItem[];
      clubs?: ClubProfile[];
    }) => {
      try {
        window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            sessionId: next.sessionId ?? sessionId,
            submissions: next.submissions ?? submissions,
            publishedEvents: next.publishedEvents ?? publishedEvents,
            publishedGallery: next.publishedGallery ?? publishedGallery,
            clubs: next.clubs ?? clubs,
          })
        );
      } catch {
        // Ignore storage errors
      }
    },
    [clubs, publishedEvents, publishedGallery, sessionId, submissions]
  );

  const session =
    DEMO_SESSIONS.find((s) => s.id === sessionId) ?? DEMO_SESSIONS[0];

  const setSessionById = useCallback(
    (id: DemoRoleId) => {
      setSessionId(id);
      persist({ sessionId: id });
    },
    [persist]
  );

  const upsertSubmission: Phase2StoreContextValue["upsertSubmission"] =
    useCallback(
      (payload) => {
        const now = new Date().toISOString();
        const existing = payload.id
          ? submissions.find((s) => s.id === payload.id)
          : undefined;
        const oldState: SubmissionStatus | "New" = existing
          ? existing.status
          : "New";
        const newState: SubmissionStatus = payload.targetStatus;

        const record: ClubSubmission = {
          id: existing?.id ?? `sub-${Date.now()}`,
          kind: payload.kind as SubmissionKind,
          clubId: payload.clubId,
          clubName: payload.clubName,
          campus: payload.campus,
          presidentId: payload.presidentId,
          presidentName: payload.presidentName,
          title: payload.title,
          dateISO: payload.dateISO,
          timeIST: payload.timeIST,
          venue: payload.venue,
          attendeeCount: payload.attendeeCount,
          summary: payload.summary,
          nextMonthPlan: payload.nextMonthPlan,
          coverImage: payload.coverImage,
          galleryPhotos: payload.galleryPhotos,
          proofUrl: payload.proofUrl,
          status: newState,
          adminFeedback:
            newState === "Submitted" ? undefined : existing?.adminFeedback,
          updatedAt: now,
          auditTrail: [
            ...(existing?.auditTrail ?? []),
            {
              id: `aud-${Date.now()}`,
              actorId: session.studentId ?? session.id,
              actorRole: session.isClubPresident ? "Club President" : session.role,
              timestamp: now,
              oldState,
              newState,
            },
          ],
        };

        const nextSubs = existing
          ? submissions.map((s) => (s.id === existing.id ? record : s))
          : [record, ...submissions];
        setSubmissions(nextSubs);
        persist({ submissions: nextSubs });
        return record;
      },
      [persist, session, submissions]
    );

  const reviewSubmission: Phase2StoreContextValue["reviewSubmission"] =
    useCallback(
      ({ submissionId, action, note, featureOnHome }) => {
        const target = submissions.find((s) => s.id === submissionId);
        if (!target) return { ok: false, error: "Submission not found." };

        if (session.role === "Student") {
          return {
            ok: false,
            error: "403 Forbidden: Admin privileges required.",
          };
        }
        if (
          session.role === "Campus Admin" &&
          session.assignedCampus !== target.campus
        ) {
          return {
            ok: false,
            error: `403 Forbidden: Campus Admin (${session.assignedCampus}) cannot modify ${target.campus} submissions.`,
          };
        }

        if (
          (action === "Request Revision" || action === "Reject") &&
          (!note || note.trim().length < 10)
        ) {
          return {
            ok: false,
            error: "Feedback/reason must be at least 10 characters.",
          };
        }

        const now = new Date().toISOString();
        const nextStatus: SubmissionStatus =
          action === "Approve"
            ? "Published"
            : action === "Request Revision"
            ? "Revision Requested"
            : "Rejected";

        const updatedSubmission: ClubSubmission = {
          ...target,
          status: nextStatus,
          adminFeedback: note?.trim() || target.adminFeedback,
          featureOnHome: action === "Approve" ? Boolean(featureOnHome) : false,
          updatedAt: now,
          auditTrail: [
            ...target.auditTrail,
            {
              id: `aud-${Date.now()}`,
              actorId: session.id,
              actorRole: session.role,
              timestamp: now,
              oldState: target.status,
              newState: nextStatus,
              note: note?.trim(),
            },
          ],
        };

        const nextSubs = submissions.map((s) =>
          s.id === target.id ? updatedSubmission : s
        );

        let nextEvents = publishedEvents;
        let nextGallery = publishedGallery;
        let nextClubs = clubs;

        // Atomic 5-surface fan-out when Approved -> Published (PRD §4.7 & §8.1)
        if (action === "Approve") {
          const slug = `${target.campus}-${target.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .slice(0, 48)}-${target.id}`;

          if (target.kind === "Event & Recap") {
            const newEvent: ClubEvent = {
              id: `evt-${target.id}`,
              slug,
              title: target.title,
              campus: target.campus,
              clubId: target.clubId,
              clubName: target.clubName,
              category: "Club Event",
              dateISO: target.dateISO,
              timeIST: target.timeIST || "4:00 PM IST",
              venue: target.venue,
              description: target.summary,
              recapSummary: target.summary,
              attendeeCount: target.attendeeCount,
              coverImage: target.coverImage,
              coverAlt: `${target.title} at PWIOI ${target.campus}`,
              featuredOnHome: Boolean(featureOnHome),
              hostedByPresidentId: target.presidentId,
            };
            nextEvents = [
              newEvent,
              ...publishedEvents.filter((e) => e.id !== newEvent.id),
            ];
          }

          if (target.galleryPhotos.length > 0) {
            const newPhotos: GalleryItem[] = target.galleryPhotos.map(
              (photo, idx) => ({
                id: `gal-${target.id}-${idx}`,
                campus: target.campus,
                eventId: `evt-${target.id}`,
                eventTitle: target.title,
                clubName: target.clubName,
                year: Number(target.dateISO.slice(0, 4)) || 2026,
                imageUrl: photo.previewUrl,
                alt: `${photo.caption} — ${target.clubName} (${target.campus})`,
                caption: photo.caption || target.title,
              })
            );
            nextGallery = [...newPhotos, ...publishedGallery];
          }

          // Award Leaderboard points per PRD Section 6.2 rules
          const earned =
            (target.kind === "Event & Recap" ? 50 : 30) +
            (target.galleryPhotos.length >= 5 ? 20 : 0) +
            (target.attendeeCount >= 50 ? 25 : 0);

          nextClubs = clubs.map((club) => {
            if (club.id !== target.clubId) return club;
            return {
              ...club,
              approvedEventsCount:
                club.approvedEventsCount +
                (target.kind === "Event & Recap" ? 1 : 0),
              workLogsCount:
                club.workLogsCount +
                (target.kind === "Monthly Work Log" ? 1 : 0),
              verifiedGalleryCount:
                club.verifiedGalleryCount +
                (target.galleryPhotos.length >= 5 ? 1 : 0),
              attendanceMilestonesCount:
                club.attendanceMilestonesCount +
                (target.attendeeCount >= 50 ? 1 : 0),
              monthlyPoints: club.monthlyPoints + earned,
              semesterPoints: club.semesterPoints + earned,
              allTimePoints: club.allTimePoints + earned,
              recentActivities: [target.title, ...club.recentActivities].slice(0, 4),
            };
          });
        }

        setSubmissions(nextSubs);
        setPublishedEvents(nextEvents);
        setPublishedGallery(nextGallery);
        setClubs(nextClubs);
        persist({
          submissions: nextSubs,
          publishedEvents: nextEvents,
          publishedGallery: nextGallery,
          clubs: nextClubs,
        });

        return { ok: true };
      },
      [clubs, persist, publishedEvents, publishedGallery, session, submissions]
    );

  return (
    <Phase2StoreContext.Provider
      value={{
        session,
        setSessionById,
        submissions,
        publishedEvents,
        publishedGallery,
        clubs,
        upsertSubmission,
        reviewSubmission,
      }}
    >
      {children}
    </Phase2StoreContext.Provider>
  );
}

export function usePhase2Store() {
  return useContext(Phase2StoreContext);
}
