import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Academic Holiday Calendar 2026",
};

const HOLIDAYS_2026 = [
  { date: "Jan 01, 2026", title: "New Year's Day", scope: "All 4 Campuses" },
  { date: "Jan 14, 2026", title: "Makar Sankranti / Pongal", scope: "All 4 Campuses" },
  { date: "Jan 26, 2026", title: "Republic Day", scope: "All 4 Campuses" },
  { date: "Mar 04, 2026", title: "Holi", scope: "All 4 Campuses" },
  { date: "Aug 15, 2026", title: "Independence Day", scope: "All 4 Campuses" },
  { date: "Oct 02, 2026", title: "Gandhi Jayanti", scope: "All 4 Campuses" },
  { date: "Nov 08, 2026", title: "Diwali Break", scope: "All 4 Campuses" },
  { date: "Dec 25, 2026", title: "Christmas Day", scope: "All 4 Campuses" },
];

export default function HolidaysPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
      <h1 className="font-[family-name:var(--font-jakarta)] text-[28px] font-bold text-[var(--campus-dark)] sm:text-[38px]">
        Academic Year 2026 Holiday Calendar
      </h1>
      <p className="mt-2 max-w-2xl text-[15px] text-[var(--campus-text-muted)]">
        Updated 2026 institutional calendar replacing outdated 2025 schedules.
        City-specific regional observances are published on each campus notice
        board.
      </p>

      <div className="mt-8 overflow-hidden rounded-lg border border-[var(--campus-border)] bg-[var(--campus-surface)]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[var(--campus-border)] bg-[var(--campus-secondary)] text-xs uppercase tracking-wider text-[var(--campus-dark)]">
            <tr>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Observance</th>
              <th className="px-4 py-3">Applicability</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--campus-border-subtle)]">
            {HOLIDAYS_2026.map((h) => (
              <tr key={h.date}>
                <td className="px-4 py-3 font-semibold text-[var(--campus-dark)]">
                  {h.date}
                </td>
                <td className="px-4 py-3 text-[var(--campus-text)]">{h.title}</td>
                <td className="px-4 py-3 text-[var(--campus-text-muted)]">
                  {h.scope}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
