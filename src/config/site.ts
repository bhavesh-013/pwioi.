export type CampusId = "all" | "bengaluru" | "noida" | "pune" | "lucknow";
export type CityCampusId = Exclude<CampusId, "all">;

export interface CampusMeta {
  id: CampusId;
  label: string;
  shortLabel: string;
  themeName: string;
  tagline: string;
  address?: string;
  cityState?: string;
  established?: string;
  highlights?: string[];
  clubCount?: number;
  studentCountLabel?: string;
  heroImage?: string;
  heroAlt?: string;
  accentHex?: string;
  tintHex?: string;
  darkHex?: string;
}

/**
 * Single configurable site constants.
 * `showcaseLabel` is kept configurable per PRD Sign-Off Checklist item #1
 * (provisional "Our Rockstars" vs "Main Characters").
 */
export const SITE_CONFIG = {
  brandName: "PW Institute of Innovation",
  brandShort: "PWIOI",
  copyrightYear: 2026,
  supportEmail: "studentsuccess@pwioi.com",
  showcaseLabel: "Our Rockstars" as "Our Rockstars" | "Main Characters",
  showcasePath: "/rockstars",
  campusStorageKey: "pwioi_active_campus",
  studentLoginExternalUrl: "https://app.pwioi.club/auth/student/login",
  teacherLoginExternalUrl: "https://app.pwioi.club/auth/teacher/login",
  adminLoginExternalUrl: "https://app.pwioi.club/auth/admin/login",
  logoUrl:
    "https://ik.imagekit.io/s0kb1s3cx3/PWIOI/pwioi.webp?updatedAt=1749631481920",
} as const;

/**
 * Provisional Phase 2 Club Leaderboard Scoring Configuration (PRD Section 6.2).
 * Editable in one place prior to final launch sign-off.
 */
export const LEADERBOARD_SCORING_RULES = [
  {
    id: "hosted_event",
    label: "Hosted Event (with recap summary)",
    points: 50,
    cap: "Max 3 events/club/month count toward leaderboard",
  },
  {
    id: "verified_gallery",
    label: "Verified Gallery Recap (≥ 5 tagged photos)",
    points: 20,
    cap: "Must link to an approved event",
  },
  {
    id: "monthly_work_log",
    label: "Monthly Work Log (on-time submission)",
    points: 30,
    cap: "Max 1 per club per calendar month",
  },
  {
    id: "attendance_milestone",
    label: "Attendance Milestone (≥ 50 verified attendees)",
    points: 25,
    cap: "Admin verifies attendance proof before approving",
  },
] as const;

export const CAMPUSES: CampusMeta[] = [
  {
    id: "all",
    label: "All Campuses",
    shortLabel: "All",
    themeName: "Neutral Slate",
    tagline: "One institution uniting Bengaluru, Noida, Pune, and Lucknow.",
  },
  {
    id: "bengaluru",
    label: "Bengaluru",
    shortLabel: "Bengaluru",
    themeName: "Cream White",
    tagline: "Flagship tech & residential innovation hub on Old Madras Road.",
    address:
      "12th Floor, Brigade Signature Tower, Old Madras Rd, Sannatammanahalli, Bengaluru, Karnataka 560049",
    cityState: "Bengaluru, Karnataka",
    established: "2023",
    clubCount: 7,
    studentCountLabel: "300+ Students",
    highlights: [
      "Dedicated residential hostel & dining facilities",
      "Smart classrooms, central library & robotics lab",
      "Active tech, entrepreneurship & cultural clubs",
    ],
    heroImage:
      "https://ik.imagekit.io/s0kb1s3cx3/PWIOI/120A6698-min.JPG?updatedAt=1749630544169",
    heroAlt:
      "Students collaborating on software prototypes during a build sprint at PWIOI Bengaluru",
    accentHex: "#71634C",
    tintHex: "#F5F1E7",
    darkHex: "#302D27",
  },
  {
    id: "noida",
    label: "Noida",
    shortLabel: "Noida",
    themeName: "Professional Blue",
    tagline: "NCR industry-corridor campus in Sector 126.",
    address: "Sector 126, Express Highway Corridor, Noida, Uttar Pradesh 201313",
    cityState: "Noida, Uttar Pradesh",
    established: "2024",
    clubCount: 7,
    studentCountLabel: "220+ Students",
    highlights: [
      "Proximity to NCR software & product engineering hubs",
      "Project sprint studios & coding lab infrastructure",
      "Industry masterclasses & product teardowns",
    ],
    heroImage:
      "https://ik.imagekit.io/s0kb1s3cx3/PWIOI/DSC00518-min.JPG?updatedAt=1749622045565",
    heroAlt:
      "Students presenting technical solutions during a workshop at PWIOI Noida",
    accentHex: "#2457B5",
    tintHex: "#EFF5FF",
    darkHex: "#18376B",
  },
  {
    id: "pune",
    label: "Pune",
    shortLabel: "Pune",
    themeName: "Sage Green",
    tagline: "Engineering, product & startup ecosystem center in Hadapsar.",
    address: "Hadapsar Industrial & IT Corridor, Pune, Maharashtra 411028",
    cityState: "Pune, Maharashtra",
    established: "2024",
    clubCount: 7,
    studentCountLabel: "160+ Students",
    highlights: [
      "Hands-on full-stack & AI engineering labs",
      "Cross-college hackathons & open-source chapters",
      "Structured mentoring with engineering practitioners",
    ],
    heroImage:
      "https://ik.imagekit.io/s0kb1s3cx3/PWIOI/DSC02212-min.JPG?updatedAt=1749621735849",
    heroAlt:
      "Students collaborating in a cloud and open-source workshop at PWIOI Pune",
    accentHex: "#35654A",
    tintHex: "#F0F5EF",
    darkHex: "#203E2C",
  },
  {
    id: "lucknow",
    label: "Lucknow",
    shortLabel: "Lucknow",
    themeName: "Terracotta",
    tagline: "Emerging tech & management leadership hub in Golf City.",
    address: "Amar Shaheed Path, Golf City, Lucknow, Uttar Pradesh 226030",
    cityState: "Lucknow, Uttar Pradesh",
    established: "2024",
    clubCount: 7,
    studentCountLabel: "140+ Students",
    highlights: [
      "Modern lecture studios & team collaboration rooms",
      "Venture-building & communications workshops",
      "Student-led tech, debate & cultural communities",
    ],
    heroImage:
      "https://ik.imagekit.io/s0kb1s3cx3/PWIOI/DSC02245-min.JPG?updatedAt=1749621735935",
    heroAlt:
      "Students leading an interactive stage showcase and discussion at PWIOI Lucknow",
    accentHex: "#A34D35",
    tintHex: "#FCF3ED",
    darkHex: "#713625",
  },
];

export const VALID_CITY_IDS: CityCampusId[] = [
  "bengaluru",
  "noida",
  "pune",
  "lucknow",
];

/**
 * Normalize legacy city spellings (e.g., "Bangalore" -> "bengaluru")
 * and silently reject invalid slugs to "all".
 */
export function normalizeCampusId(raw?: string | null): CampusId {
  if (!raw) return "all";
  const cleaned = raw.trim().toLowerCase();
  if (cleaned === "bangalore" || cleaned === "blr" || cleaned === "bengaluru") {
    return "bengaluru";
  }
  if (cleaned === "noida" || cleaned === "pune" || cleaned === "lucknow") {
    return cleaned;
  }
  if (cleaned === "all") return "all";
  return "all";
}

export function getCampusMeta(id: CampusId): CampusMeta {
  return CAMPUSES.find((c) => c.id === id) ?? CAMPUSES[0];
}
