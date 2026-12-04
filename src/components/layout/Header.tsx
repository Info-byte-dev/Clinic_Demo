"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, Calendar, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { useLocationContext } from "@/components/providers/LocationProvider";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { selectedLocation } = useLocationContext();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b border-[var(--border)] bg-white/95 backdrop-blur-md transition-shadow duration-200 ${
        scrolled ? "shadow-[0_6px_24px_rgba(22,43,58,0.06)]" : ""
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-1.5 sm:px-6 lg:gap-4 lg:px-8 lg:py-3">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2 rounded-lg py-0.5 focus-visible:outline-2 lg:gap-2.5 lg:py-1"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--primary)] text-white shadow-xs lg:h-10 lg:w-10 lg:rounded-xl"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4.5 w-4.5 lg:h-5 lg:w-5"
            >
              <path d="M7 4.5C5.2 4.5 4 6 4 8c0 2.7 1.2 4.3 1.7 7.1.3 1.8.8 4.4 2.1 4.4 1.1 0 1.5-1.9 2.2-3.5.5-1.1 1.2-1.5 2-1.5s1.5.4 2 1.5c.7 1.6 1.1 3.5 2.2 3.5 1.3 0 1.8-2.6 2.1-4.4C18.8 12.3 20 10.7 20 8c0-2-1.2-3.5-3-3.5-1.5 0-2.6.8-3.5 1.2-.9.4-2.1.4-3 0C9.6 5.3 8.5 4.5 7 4.5Z" />
            </svg>
          </span>
          <div className="min-w-0 leading-tight">
            <span className="block truncate whitespace-nowrap font-heading text-base font-bold text-[var(--heading)] sm:text-lg">
              {siteConfig.name}
            </span>
            <span className="hidden text-[11px] font-medium text-[var(--muted)] lg:block">
              Jaipur Multi-Centre Clinic
            </span>
          </div>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {siteConfig.navLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[var(--bg-mint)] text-[var(--primary)]"
                    : "text-[var(--body)] hover:bg-[var(--bg-mint)]/60 hover:text-[var(--heading)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden lg:block">
            <Button
              href={`/appointment?location=${selectedLocation.id}`}
              size="sm"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Book Appointment</span>
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex items-center justify-center rounded-lg border border-[var(--border)] bg-white p-1.5 text-[var(--heading)] hover:bg-[var(--bg-mint)] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-[var(--border)] bg-white lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="space-y-1 px-4 py-4">
              {siteConfig.navLinks.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-xl px-4 py-2.5 text-base font-medium ${
                      active
                        ? "bg-[var(--bg-mint)] text-[var(--primary)]"
                        : "text-[var(--heading)] hover:bg-[var(--bg-mint)]/60"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="mt-4 flex flex-col gap-2.5 border-t border-[var(--border)] pt-4">
                <Button href={`/appointment?location=${selectedLocation.id}`} className="w-full">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Book Appointment</span>
                </Button>
                <Button
                  href={`tel:${selectedLocation.phone}`}
                  variant="outline"
                  className="w-full"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {selectedLocation.shortName}</span>
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
