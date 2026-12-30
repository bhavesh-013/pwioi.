"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  normalizeCampusId,
  SITE_CONFIG,
  type CampusId,
} from "@/config/site";

interface CampusContextValue {
  campus: CampusId;
  setCampus: (next: CampusId) => void;
  buildCampusHref: (path: string, targetCampus?: CampusId) => string;
}

const CampusContext = createContext<CampusContextValue>({
  campus: "all",
  setCampus: () => {},
  buildCampusHref: (path) => path,
});

function CampusSyncInner({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [campus, setCampusState] = useState<CampusId>("all");

  // Hydrate initial campus from URL query param -> localStorage -> "all"
  useEffect(() => {
    const rawParam = searchParams.get("campus");
    if (rawParam !== null) {
      const normalized = normalizeCampusId(rawParam);
      setCampusState(normalized);
      document.documentElement.setAttribute("data-campus", normalized);
      try {
        window.localStorage.setItem(SITE_CONFIG.campusStorageKey, normalized);
      } catch {
        // Ignore storage errors in restricted environments
      }
      // Edge case: if an invalid ?campus= slug appears, fall back silently to All and clean URL
      if (rawParam.toLowerCase() !== normalized) {
        const nextParams = new URLSearchParams(searchParams.toString());
        if (normalized === "all") {
          nextParams.delete("campus");
        } else {
          nextParams.set("campus", normalized);
        }
        const qs = nextParams.toString();
        router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
      }
      return;
    }

    let stored: CampusId = "all";
    try {
      stored = normalizeCampusId(
        window.localStorage.getItem(SITE_CONFIG.campusStorageKey)
      );
    } catch {
      stored = "all";
    }
    setCampusState(stored);
    document.documentElement.setAttribute("data-campus", stored);
  }, [pathname, router, searchParams]);

  const setCampus = useCallback(
    (next: CampusId) => {
      const normalized = normalizeCampusId(next);
      setCampusState(normalized);
      document.documentElement.setAttribute("data-campus", normalized);
      try {
        window.localStorage.setItem(SITE_CONFIG.campusStorageKey, normalized);
      } catch {
        // Ignore storage errors
      }
      const nextParams = new URLSearchParams(searchParams.toString());
      if (normalized === "all") {
        nextParams.delete("campus");
      } else {
        nextParams.set("campus", normalized);
      }
      const qs = nextParams.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams]
  );

  const buildCampusHref = useCallback(
    (path: string, targetCampus?: CampusId) => {
      const active = targetCampus ?? campus;
      if (active === "all" || path.startsWith("http") || path.startsWith("mailto:")) {
        return path;
      }
      const [base, hash] = path.split("#");
      const sep = base.includes("?") ? "&" : "?";
      const withCampus = `${base}${sep}campus=${active}`;
      return hash ? `${withCampus}#${hash}` : withCampus;
    },
    [campus]
  );

  return (
    <CampusContext.Provider value={{ campus, setCampus, buildCampusHref }}>
      {children}
    </CampusContext.Provider>
  );
}

export function CampusProvider({ children }: { children: React.ReactNode }) {
  return (
    <React.Suspense
      fallback={
        <CampusContext.Provider
          value={{
            campus: "all",
            setCampus: () => {},
            buildCampusHref: (p) => p,
          }}
        >
          {children}
        </CampusContext.Provider>
      }
    >
      <CampusSyncInner>{children}</CampusSyncInner>
    </React.Suspense>
  );
}

export function useCampus() {
  return useContext(CampusContext);
}
