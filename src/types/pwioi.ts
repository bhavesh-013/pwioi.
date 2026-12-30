import type { CityCampusId } from "@/config/site";

export type SchoolId = "SOT" | "SOM";
export type BatchShort = "Class of '27" | "Class of '28" | "Class of '29";

export type EventCategory =
  | "Club Event"
  | "Workshop"
  | "Hackathon"
  | "Masterclass"
  | "Cultural";

export interface PersonProfile {
  id: string;
  name: string;
  role: string;
  organization: string;
  credential: string;
  mentorsIn: string[];
  school: SchoolId | "Leadership";
  linkedinUrl?: string;
  photoUrl: string;
  photoPosition?: string;
  isLeadership?: boolean;
  bio?: string;
}

export interface CurriculumModule {
  id: string;
  code: string;
  title: string;
  what: string;
  why: string;
  outcomes: string[];
  skills: string[];
  projects: string[];
  mentorIds: string[];
}

export interface CurriculumSemester {
  semester: number;
  year: 1 | 2 | 3 | 4;
  title: string;
  status: "published" | "in_review";
  summary: string;
  modules: CurriculumModule[];
}

export interface ClubEvent {
  id: string;
  slug: string;
  title: string;
  campus: CityCampusId;
  clubId: string;
  clubName: string;
  category: EventCategory;
  dateISO: string; // YYYY-MM-DD
  timeIST: string;
  venue: string;
  description: string;
  coverImage: string;
  coverAlt: string;
  rsvpUrl?: string;
  recapSummary?: string;
  attendeeCount?: number;
  galleryImageIds?: string[];
  featuredOnHome?: boolean;
  hostedByPresidentId?: string;
}

export interface GalleryItem {
  id: string;
  campus: CityCampusId;
  eventId?: string;
  eventTitle: string;
  clubName: string;
  year: number;
  imageUrl: string;
  alt: string;
  caption: string;
}

export interface ClubProfile {
  id: string;
  slug: string;
  name: string;
  campus: CityCampusId;
  category: "Technical" | "Entrepreneurship" | "Product & Design" | "Cultural" | "Sports";
  description: string;
  presidentName: string;
  presidentBatch: BatchShort;
  presidentId: string;
  memberCount: number;
  recentActivities: string[];
  achievements: string[];
  approvedEventsCount: number;
  workLogsCount: number;
  verifiedGalleryCount: number;
  attendanceMilestonesCount: number;
  monthlyPoints: number;
  semesterPoints: number;
  allTimePoints: number;
  coverImage: string;
  coverAlt: string;
}

export type PlacementStatus =
  | "Full-Time Placed"
  | "Active Internship"
  | "Ready to Hire";

export interface RockstarStudent {
  id: string;
  name: string;
  photoUrl: string;
  campus: CityCampusId;
  school: SchoolId;
  batch: BatchShort;
  status: PlacementStatus;
  company?: string;
  role?: string;
  skills: string[];
  resumeUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  kaggleUrl?: string;
  hasConsent: boolean;
  featuredOnHome?: boolean;
  isClubPresident?: boolean;
  clubId?: string;
}

export interface StudentProject {
  id: string;
  title: string;
  type: "Internal" | "External";
  campus: CityCampusId;
  school: SchoolId;
  summary: string;
  techStack: string[];
  builders: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface StudentStartup {
  id: string;
  name: string;
  campus: CityCampusId;
  stage: string;
  oneLiner: string;
  founders: string[];
  batch: BatchShort;
  websiteUrl?: string;
}

export interface CoreSkillsetSummary {
  id: string;
  school: SchoolId;
  domain: string;
  description: string;
  keyTools: string[];
  verifiedStudentsCount: number;
}

export interface PlacementStatsReport {
  lastUpdated: string;
  fullTimePlaced: number;
  activeInternships: number;
  readyToHire: number;
  hiringPartnersCount: number;
  placementRateLabel: string;
  medianSummaryLabel: string;
  hiringPartners: string[];
}

export type SubmissionStatus =
  | "Draft"
  | "Submitted"
  | "In Review"
  | "Revision Requested"
  | "Approved"
  | "Published"
  | "Rejected";

export type SubmissionKind = "Event & Recap" | "Monthly Work Log";

export interface AuditEntry {
  id: string;
  actorId: string;
  actorRole: string;
  timestamp: string;
  oldState: SubmissionStatus | "New";
  newState: SubmissionStatus;
  note?: string;
}

export interface ClubSubmission {
  id: string;
  kind: SubmissionKind;
  clubId: string;
  clubName: string;
  campus: CityCampusId;
  presidentId: string;
  presidentName: string;
  title: string;
  dateISO: string;
  timeIST: string;
  venue: string;
  attendeeCount: number;
  summary: string;
  nextMonthPlan?: string;
  coverImage: string;
  galleryPhotos: { name: string; previewUrl: string; caption: string }[];
  proofUrl?: string;
  status: SubmissionStatus;
  adminFeedback?: string;
  featureOnHome?: boolean;
  updatedAt: string;
  auditTrail: AuditEntry[];
}
