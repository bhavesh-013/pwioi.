import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "External Scholarships",
};

export default function ExternalScholarshipPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
      <h1 className="font-[family-name:var(--font-jakarta)] text-[28px] font-bold text-[var(--campus-dark)] sm:text-[38px]">
        External Scholarship Support
      </h1>
      <p className="mt-3 max-w-2xl text-[15px] text-[var(--campus-text-muted)]">
        PWIOI assists eligible students across Bengaluru, Noida, Pune, and
        Lucknow with verification documents for state, central, and foundation
        scholarships. Contact studentsuccess@pwioi.com for official enrollment
        bonafide letters.
      </p>
    </div>
  );
}
