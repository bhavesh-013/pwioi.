import {
  LEADERBOARD_SCORING_RULES,
  normalizeCampusId,
  type CampusId,
  type CityCampusId,
} from "@/config/site";
import {
  CLUBS_DATA,
  CORE_SKILLSETS,
  CURRICULUM_BY_SCHOOL,
  EVENTS_DATA,
  GALLERY_DATA,
  LEADERSHIP_AND_MENTORS,
  PLACEMENT_STATS,
  ROCKSTAR_STUDENTS,
  STUDENT_PROJECTS,
  STUDENT_STARTUPS,
} from "@/data/mockData";
import type {
  BatchShort,
  ClubEvent,
  ClubProfile,
  CurriculumSemester,
  GalleryItem,
  PersonProfile,
  PlacementStatsReport,
  PlacementStatus,
  RockstarStudent,
  SchoolId,
  StudentProject,
  StudentStartup,
} from "@/types/pwioi";

/**
 * Clean Data Service Layer.
 * Currently backed by local verified prototype data; structured so each method
 * can be swapped with fetch() calls to production PWIOI APIs without changing UI components.
 */

const VALID_BATCHES: BatchShort[] = ["Class of '27", "Class of '28", "Class of '29"];

/** Reject malformed strings like false, null, undefined, yyyy before public render (PRD §6.5). */
export function isValidDisplayText(val?: string | null): val is string {
  if (!val) return false;
  const trimmed = val.trim().toLowerCase();
  return (
    trimmed.length > 0 &&
    trimmed !== "false" &&
    trimmed !== "null" &&
    trimmed !== "undefined" &&
    trimmed !== "yyyy"
  );
}

export function sanitizeBatch(raw?: string | null): BatchShort | null {
  if (!isValidDisplayText(raw)) return null;
  if (VALID_BATCHES.includes(raw as BatchShort)) return raw as BatchShort;
  if (raw.includes("2027") || raw.includes("'27")) return "Class of '27";
  if (raw.includes("2028") || raw.includes("'28")) return "Class of '28";
  if (raw.includes("2029") || raw.includes("'29")) return "Class of '29";
  return null;
}

export function getLeadershipAndMentors(): {
  leadership: PersonProfile[];
  mentors: PersonProfile[];
} {
  const leadership = LEADERSHIP_AND_MENTORS.filter((p) => p.isLeadership);
  const mentors = LEADERSHIP_AND_MENTORS;
  return { leadership, mentors };
}

export function getMentorById(id: string): PersonProfile | undefined {
  return LEADERSHIP_AND_MENTORS.find((m) => m.id === id);
}

export function getCurriculum(school: SchoolId): CurriculumSemester[] {
  return CURRICULUM_BY_SCHOOL[school];
}

export function filterEvents(
  events: ClubEvent[],
  options: {
    campus?: CampusId;
    clubId?: string;
    tab?: "upcoming" | "past";
    referenceDateISO?: string;
  }
): ClubEvent[] {
  const refDate = options.referenceDateISO ?? "2026-12-30";
  const campus = options.campus ?? "all";
  let list = events.filter((evt) => {
    if (campus !== "all" && evt.campus !== campus) return false;
    if (options.clubId && options.clubId !== "all" && evt.clubId !== options.clubId) {
      return false;
    }
    return true;
  });

  if (options.tab === "upcoming") {
    list = list
      .filter((e) => e.dateISO >= refDate)
      .sort((a, b) => a.dateISO.localeCompare(b.dateISO));
  } else if (options.tab === "past") {
    list = list
      .filter((e) => e.dateISO < refDate)
      .sort((a, b) => b.dateISO.localeCompare(a.dateISO));
  }
  return list;
}

export function getEventBySlug(
  slug: string,
  extraEvents: ClubEvent[] = []
): ClubEvent | undefined {
  return [...extraEvents, ...EVENTS_DATA].find((e) => e.slug === slug);
}

export function filterGallery(
  items: GalleryItem[],
  options: {
    campus?: CampusId;
    eventId?: string;
    year?: number | "all";
  }
): GalleryItem[] {
  const campus = options.campus ?? "all";
  return items.filter((item) => {
    if (campus !== "all" && item.campus !== campus) return false;
    if (options.eventId && options.eventId !== "all" && item.eventId !== options.eventId) {
      return false;
    }
    if (options.year && options.year !== "all" && item.year !== options.year) {
      return false;
    }
    return true;
  });
}

export function getClubs(campus: CampusId = "all"): ClubProfile[] {
  if (campus === "all") return CLUBS_DATA;
  return CLUBS_DATA.filter((c) => c.campus === campus);
}

export function getClubBySlug(slug: string): ClubProfile | undefined {
  return CLUBS_DATA.find((c) => c.slug === slug);
}

/**
 * Public Rockstar directory enforces strict privacy & schema validation (PRD §6.5):
 * - Excludes any record with hasConsent === false
 * - Rejects malformed batch/name strings
 */
export function getConsentedStudents(filters?: {
  campus?: CampusId;
  school?: SchoolId | "all";
  batch?: BatchShort | "all";
  status?: PlacementStatus | "all";
  query?: string;
}): RockstarStudent[] {
  const q = filters?.query?.trim().toLowerCase() ?? "";
  return ROCKSTAR_STUDENTS.filter((stu) => {
    if (!stu.hasConsent) return false;
    if (!isValidDisplayText(stu.name)) return false;
    const validBatch = sanitizeBatch(stu.batch);
    if (!validBatch) return false;

    if (filters?.campus && filters.campus !== "all" && stu.campus !== filters.campus) {
      return false;
    }
    if (filters?.school && filters.school !== "all" && stu.school !== filters.school) {
      return false;
    }
    if (filters?.batch && filters.batch !== "all" && validBatch !== filters.batch) {
      return false;
    }
    if (filters?.status && filters.status !== "all" && stu.status !== filters.status) {
      return false;
    }
    if (q) {
      const hay = [
        stu.name,
        stu.company ?? "",
        stu.role ?? "",
        ...stu.skills,
        stu.campus,
      ]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function getProjects(campus: CampusId = "all"): StudentProject[] {
  if (campus === "all") return STUDENT_PROJECTS;
  return STUDENT_PROJECTS.filter((p) => p.campus === campus);
}

export function getStartups(campus: CampusId = "all"): StudentStartup[] {
  if (campus === "all") return STUDENT_STARTUPS;
  return STUDENT_STARTUPS.filter((s) => s.campus === campus);
}

export function getCoreSkillsets(school: SchoolId | "all" = "all") {
  if (school === "all") return CORE_SKILLSETS;
  return CORE_SKILLSETS.filter((s) => s.school === school);
}

export function getPlacementStats(): PlacementStatsReport {
  return PLACEMENT_STATS;
}

export function buildPlacementCsv(students: RockstarStudent[]): string {
  const headers = [
    "Name",
    "Campus",
    "School",
    "Batch",
    "Status",
    "Company",
    "Role",
    "Skills",
  ];
  const rows = students.map((s) => [
    s.name,
    normalizeCampusId(s.campus),
    s.school,
    s.batch,
    s.status,
    s.company ?? "-",
    s.role ?? "-",
    s.skills.join("; "),
  ]);
  const escape = (cell: string) => `"${cell.replace(/"/g, '""')}"`;
  return [headers, ...rows]
    .map((r) => r.map(escape).join(","))
    .join("\n");
}

export function calculateClubPointsFromMetrics(params: {
  approvedEvents: number;
  verifiedGalleries: number;
  workLogs: number;
  attendanceMilestones: number;
}): number {
  const eventPts =
    Math.min(params.approvedEvents, 3) * LEADERBOARD_SCORING_RULES[0].points;
  const galleryPts =
    params.verifiedGalleries * LEADERBOARD_SCORING_RULES[1].points;
  const logPts =
    Math.min(params.workLogs, 1) * LEADERBOARD_SCORING_RULES[2].points;
  const attendancePts =
    params.attendanceMilestones * LEADERBOARD_SCORING_RULES[3].points;
  return eventPts + galleryPts + logPts + attendancePts;
}

export function formatCampusDisplay(campus: CityCampusId): string {
  return campus.charAt(0).toUpperCase() + campus.slice(1);
}
