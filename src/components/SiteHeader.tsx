"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Menu, User, X } from "lucide-react";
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
    <header className="sticky top-0 z-40 border-b border-white/15 bg-[var(--campus-nav-bg)] text-white transition-colors duration-200">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-[4px] focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--campus-dark)]"
      >
        Skip to main content
      </a>

      {/* Main Institutional Navbar */}
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
        <Link
          href={buildCampusHref("/")}
          className="flex min-h-[44px] items-center gap-3 rounded-[4px] pr-2 focus-visible:outline-white"
          aria-label="PW Institute of Innovation Home"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-white p-1">
            <img
              src={SITE_CONFIG.logoUrl}
              alt="PWIOI official logo"
              width={32}
              height={32}
              className="h-full w-full object-contain"
            />
          </span>
          <span className="leading-tight">
            <span className="block font-[family-name:var(--font-heading)] text-[17px] font-semibold tracking-tight text-white">
              PWIOI
            </span>
            <span className="hidden text-[11px] font-normal tracking-wide text-white/80 sm:block">
              Institute of Innovation
            </span>
          </span>
        </Link>

        {/* Desktop Nav — White text, subtle underline indicator, no heavy boxes */}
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
                className={`nav-link-underline inline-flex min-h-[44px] items-center px-2.5 py-2 text-[15px] font-medium transition-colors focus-visible:outline-white ${
                  active ? "text-white" : "text-white/85 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Distinguishable Student Login CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2">
          <Link
            href="/account"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[6px] bg-white px-4 py-2 text-[15px] font-semibold text-[var(--campus-dark)] transition-colors hover:bg-[var(--campus-secondary)] focus-visible:outline-white"
          >
            <User className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Student Login</span>
            <span className="sm:hidden">Login</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-primary-nav"
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[6px] border border-white/25 bg-white/10 text-white hover:bg-white/20 focus-visible:outline-white lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Integrated Campus Switcher Bar */}
      <div className="border-t border-white/15 bg-[var(--campus-contrast-bg)]">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3 px-4 py-1.5 sm:px-6">
          <div className="hidden items-center gap-2 text-[12px] font-medium uppercase tracking-wider text-white/75 sm:flex">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Campus</span>
          </div>

          <div
            role="group"
            aria-label="Select campus view"
            className="flex w-full items-center gap-1 overflow-x-auto sm:w-auto"
          >
            {CAMPUSES.map((c) => {
              const selected = campus === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => handleSelectCampus(c.id)}
                  aria-pressed={selected}
                  className={`inline-flex min-h-[44px] shrink-0 items-center rounded-[4px] px-3 py-1.5 text-[14px] transition-colors focus-visible:outline-white ${
                    selected
                      ? "bg-white font-semibold text-[var(--campus-dark)]"
                      : "font-medium text-white/80 hover:bg-white/10 hover:text-white"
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

      {/* Accessible Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-primary-nav"
          aria-label="Mobile navigation"
          className="border-t border-white/15 bg-[var(--campus-contrast-bg)] px-4 py-3 lg:hidden"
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
                    className={`flex min-h-[44px] items-center justify-between rounded-[4px] px-3 py-2 text-[15px] ${
                      active
                        ? "bg-white/15 font-semibold text-white"
                        : "font-medium text-white/85 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span className="text-[12px] font-semibold uppercase tracking-wider text-white/90">
                        Active
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-3 flex flex-wrap gap-2 border-t border-white/15 pt-3 text-sm">
            <Link
              href={buildCampusHref("/leaderboard")}
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex min-h-[44px] items-center rounded-[4px] border border-white/25 px-3 py-2 font-medium text-white hover:bg-white/10"
            >
              Club Leaderboard
            </Link>
            <Link
              href="/dashboard/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex min-h-[44px] items-center rounded-[4px] border border-white/25 px-3 py-2 font-medium text-white hover:bg-white/10"
            >
              Admin Queue
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
