import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Attendance Moved to Student Account",
};

export default function AttendanceNoticePage() {
  return (
    <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6">
      <div className="max-w-xl rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)] p-6">
        <h1 className="font-[family-name:var(--font-jakarta)] text-2xl font-bold text-[var(--campus-dark)]">
          Attendance Portal Relocated
        </h1>
        <p className="mt-2 text-sm text-[var(--campus-text-muted)]">
          The legacy public attendance redirect has been retired. Enrolled
          students can access official attendance inside the authenticated
          Student Portal.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={SITE_CONFIG.studentLoginExternalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center rounded-md bg-[var(--campus-primary)] px-4 py-2 text-sm font-semibold text-white"
          >
            Open Student Portal (app.pwioi.club)
          </a>
          <Link
            href="/account"
            className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--campus-border)] px-4 py-2 text-sm font-semibold text-[var(--campus-dark)]"
          >
            Go to Student Account
          </Link>
        </div>
      </div>
    </div>
  );
}
