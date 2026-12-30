import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PW LeapX Startup Grants",
};

export default function StartupGrantsPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
      <h1 className="font-[family-name:var(--font-jakarta)] text-[28px] font-bold text-[var(--campus-dark)] sm:text-[38px]">
        PW LeapX &amp; Student Startup Grants
      </h1>
      <p className="mt-3 max-w-2xl text-[15px] text-[var(--campus-text-muted)]">
        Student founders across all four campuses can pitch prototype MVPs for
        seed micro-grants, cloud credits, and legal/mentorship support through
        campus E-Cell &amp; Venture Studio chapters.
      </p>
    </div>
  );
}
