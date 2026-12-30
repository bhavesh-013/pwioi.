"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Menu, UserCheck, X } from "lucide-react";
import { CAMPUSES, SITE_CONFIG, type CampusId } from "@/config/site";
import { useCampus } from "@/components/CampusProvider";

export function SiteHeader() {
  const pathname = usePathname();
  const { campus, setCampus, buildCampusHref } = useCampus();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Campuses", href: "/campuses" },
    { label: "Events", href: "/events" },
    { label: "Academics", href: "/academics" },
    { label: "Campus Life", href: "/campus-life" },
    { label: "Clubs", href: "/clubs" },
    { label: SITE_CONFIG.showcaseLabel, href: SITE_CONFIG.showcasePath },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleSelectCampus = (id: CampusId) => {
    setCampus(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--campus-border)] bg-[var(--campus-surface)]">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-[var(--campus-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {/* Primary Navigation Row */}
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <Link
            href={buildCampusHref("/")}
            className="flex min-h-[44px] items-center gap-2.5 rounded-md pr-2 text-left"
            aria-label="PW Institute of Innovation Home"
          >
            <img
              src={SITE_CONFIG.logoUrl}
              alt="PWIOI logo"
              width={36}
              height={36}
              className="h-9 w-9 rounded-md border border-[var(--campus-border-subtle)] bg-white object-contain p-0.5"
            />
            <div className="leading-tight">
              <span className="block font-[family-name:var(--font-jakarta)] text-base font-bold tracking-tight text-[var(--campus-dark)]">
                PWIOI
              </span>
              <span className="hidden text-[11px] font-medium text-[var(--campus-text-muted)] sm:block">
                Institute of Innovation
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={buildCampusHref(item.href)}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-[44px] items-center rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[var(--campus-secondary)] font-semibold text-[var(--campus-dark)] underline decoration-[var(--campus-primary)] decoration-2 underline-offset-8"
                    : "text-[var(--campus-text-muted)] hover:bg-[var(--campus-bg)] hover:text-[var(--campus-dark)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions & Mobile Toggle */}
        <div className="flex items-center gap-2">
          <Link
            href="/account"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[var(--campus-primary)] bg-[var(--campus-primary)] px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--campus-primary-hover)]"
          >
            <UserCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Student Login</span>
            <span className="sm:hidden">Login</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-primary-nav"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--campus-border)] bg-[var(--campus-surface)] text-[var(--campus-dark)] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Persistent Four-Campus Switcher Bar */}
      <div className="border-t border-[var(--campus-border-subtle)] bg-[var(--campus-bg)]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-2 px-4 py-2 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--campus-text-muted)]">
            <MapPin
              className="h-3.5 w-3.5 text-[var(--campus-primary)]"
              aria-hidden="true"
            />
            <span>Campus View</span>
          </div>

          <div
            role="group"
            aria-label="Select campus view"
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:pb-0"
          >
            {CAMPUSES.map((c) => {
              const selected = campus === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => handleSelectCampus(c.id)}
                  aria-pressed={selected}
                  className={`inline-flex min-h-[44px] shrink-0 items-center rounded-md border px-3.5 py-2 text-sm font-medium transition-colors ${
                    selected
                      ? "border-[var(--campus-primary)] bg-[var(--campus-primary)] font-semibold text-white"
                      : "border-[var(--campus-border)] bg-[var(--campus-surface)] text-[var(--campus-dark)] hover:bg-[var(--campus-secondary)]"
                  }`}
                >
                  <span className="sm:hidden">{c.shortLabel}</span>
                  <span className="hidden sm:inline">{c.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-primary-nav"
          aria-label="Mobile navigation"
          className="border-t border-[var(--campus-border)] bg-[var(--campus-surface)] px-4 py-3 lg:hidden"
        >
          <ul className="grid gap-1">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={buildCampusHref(item.href)}
                    onClick={() => setMobileMenuOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-[44px] items-center justify-between rounded-md px-3 py-2 text-base font-medium ${
                      active
                        ? "bg-[var(--campus-secondary)] font-semibold text-[var(--campus-dark)]"
                        : "text-[var(--campus-dark)] hover:bg-[var(--campus-bg)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span className="text-xs font-semibold text-[var(--campus-primary-on-secondary)]">
                        Active
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-3 flex flex-wrap gap-2 border-t border-[var(--campus-border-subtle)] pt-3 text-sm">
            <Link
              href="/leaderboard"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--campus-border)] px-3 py-2 font-medium text-[var(--campus-dark)]"
            >
              Club Leaderboard
            </Link>
            <Link
              href="/dashboard/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--campus-border)] px-3 py-2 font-medium text-[var(--campus-dark)]"
            >
              Admin Queue
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
