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
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-lg py-1 focus-visible:outline-2"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary)] font-heading text-sm font-bold text-white shadow-xs">
            {siteConfig.logoMark}
          </span>
          <div className="leading-tight">
            <span className="block font-heading text-base font-bold text-[var(--heading)] sm:text-lg">
              {siteConfig.name}
            </span>
            <span className="block text-[11px] font-medium text-[var(--muted)]">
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

        <div className="flex items-center gap-2.5">
          <Button
            href={`/appointment?location=${selectedLocation.id}`}
            size="sm"
            className="hidden sm:inline-flex"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <span>Book Appointment</span>
          </Button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex items-center justify-center rounded-xl border border-[var(--border)] bg-white p-2.5 text-[var(--heading)] hover:bg-[var(--bg-mint)] lg:hidden"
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
