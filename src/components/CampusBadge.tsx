import type { CityCampusId } from "@/config/site";
import { formatCampusDisplay } from "@/services/pwioiService";

export function CampusBadge({ campus }: { campus: CityCampusId }) {
  return (
    <span className="inline-flex items-center rounded-md border border-[var(--campus-border)] bg-[var(--campus-secondary)] px-2.5 py-0.5 text-xs font-semibold text-[var(--campus-dark)]">
      {formatCampusDisplay(campus)}
    </span>
  );
}
