"use client";

import React from "react";
import Link from "next/link";
import { CAMPUSES, SITE_CONFIG } from "@/config/site";
import { useCampus } from "@/components/CampusProvider";

const POLICIES = [
  {
    label: "Code of Conduct",
    href: "https://drive.google.com/file/d/1GJRLD1LiBNI0-kN9IHBKNRToOCdYjtNw/view?usp=sharing",
  },
  {
    label: "Attendance Policy",
    href: "https://drive.google.com/file/d/1lv3-vPzostvvHCLLhooXRIl4pd5lEXfw/view?usp=sharing",
  },
  {
    label: "Scholarship Policy",
    href: "https://drive.google.com/file/d/1yZnQDkKua2D1oWQBtHU_xRq8auXrKtGu/view?usp=sharing",
  },
  {
    label: "Examination Policy",
    href: "https://drive.google.com/file/d/1wxkUKD_MFo22ZPpxEDy8CgKdTuHN16wP/view?usp=sharing",
  },
  {
    label: "Career Services Policy",
    href: "https://drive.google.com/file/d/1mf76AtfWKcxtYJJIjedBTXR5XHreT49L/view?usp=sharing",
  },
  {
    label: "Anti-Ragging & Safety Policies",
    href: "https://drive.google.com/file/d/1K8Z4nVVk6_Py8ja_uC3gmYEtNP9owuYM/view?usp=sharing",
  },
];

export function SiteFooter() {
  const { buildCampusHref } = useCampus();
  const cityCampuses = CAMPUSES.filter((c) => c.id !== "all");

  return (
    <footer className="border-t border-[var(--campus-border)] bg-[var(--campus-surface)] text-sm text-[var(--campus-text-muted)]">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Institution */}
          <div>
            <div className="flex items-center gap-2.5">
              <img
                src={SITE_CONFIG.logoUrl}
                alt="PWIOI logo"
                width={32}
                height={32}
                className="h-8 w-8 rounded-[4px] border border-[var(--campus-border)] bg-white object-contain p-0.5"
              />
              <span className="font-[family-name:var(--font-heading)] text-base font-semibold text-[var(--campus-dark)]">
                {SITE_CONFIG.brandName}
              </span>
            </div>
            <p className="mt-3 leading-relaxed">
              Industry-integrated School of Technology and School of Management
              connecting Bengaluru, Noida, Pune, and Lucknow.
            </p>
            <p className="mt-4">
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className="font-medium text-[var(--campus-primary)] underline underline-offset-4 hover:text-[var(--campus-dark)]"
              >
                {SITE_CONFIG.supportEmail}
              </a>
            </p>
          </div>

          {/* Column 2: Explore & Student Resources */}
          <div>
            <h2 className="font-[family-name:var(--font-heading)] text-xs font-semibold uppercase tracking-wider text-[var(--campus-dark)]">
              Explore & Resources
            </h2>
            <ul className="mt-3 space-y-2">
              <li>
                <Link
                  href={buildCampusHref("/campuses")}
                  className="hover:text-[var(--campus-dark)] hover:underline"
                >
                  All 4 Campuses
                </Link>
              </li>
              <li>
                <Link
                  href={buildCampusHref("/gallery")}
                  className="hover:text-[var(--campus-dark)] hover:underline"
                >
                  Campus Photo Gallery
                </Link>
              </li>
              <li>
                <Link
                  href={buildCampusHref("/holidays")}
                  className="hover:text-[var(--campus-dark)] hover:underline"
                >
                  Academic Holiday Calendar ({SITE_CONFIG.copyrightYear})
                </Link>
              </li>
              <li>
                <Link
                  href="/external_scholarship"
                  className="hover:text-[var(--campus-dark)] hover:underline"
                >
                  External Scholarships
                </Link>
              </li>
              <li>
                <Link
                  href="/startup_grants"
                  className="hover:text-[var(--campus-dark)] hover:underline"
                >
                  PW LeapX Startup Grants
                </Link>
              </li>
              <li>
                <Link
                  href={buildCampusHref("/leaderboard")}
                  className="hover:text-[var(--campus-dark)] hover:underline"
                >
                  Club Leaderboard (Phase 2)
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Portals & Governance */}
          <div>
            <h2 className="font-[family-name:var(--font-heading)] text-xs font-semibold uppercase tracking-wider text-[var(--campus-dark)]">
              Portals & Policies
            </h2>
            <ul className="mt-3 space-y-2">
              <li>
                <Link
                  href="/account"
                  className="hover:text-[var(--campus-dark)] hover:underline"
                >
                  Student Account & Club Uploads
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard/admin"
                  className="hover:text-[var(--campus-dark)] hover:underline"
                >
                  Admin Review Queue (Prototype)
                </Link>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.teacherLoginExternalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--campus-dark)] hover:underline"
                >
                  Teacher Portal (app.pwioi.club)
                </a>
              </li>
              {POLICIES.map((pol) => (
                <li key={pol.label}>
                  <a
                    href={pol.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--campus-dark)] hover:underline"
                  >
                    {pol.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Four Campus Addresses */}
          <div>
            <h2 className="font-[family-name:var(--font-heading)] text-xs font-semibold uppercase tracking-wider text-[var(--campus-dark)]">
              Campus Hubs
            </h2>
            <ul className="mt-3 space-y-3">
              {cityCampuses.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/campuses/${c.id}?campus=${c.id}`}
                    className="font-semibold text-[var(--campus-dark)] hover:underline"
                  >
                    PWIOI {c.label}
                  </Link>
                  <p className="text-xs leading-relaxed text-[var(--campus-text-muted)]">
                    {c.address}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[var(--campus-border-subtle)] pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}. All rights
            reserved.
          </p>
          <p>
            Attendance links have moved inside Student Login · Strictly School of
            Technology &amp; School of Management
          </p>
        </div>
      </div>
    </footer>
  );
}
