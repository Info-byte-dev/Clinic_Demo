import React from "react";
import Link from "next/link";
import { Phone, Clock, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { locations } from "@/data/locations";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[#f2f8f6] pb-20 pt-14 text-sm text-[var(--body)] md:pb-10">
      <Container>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary)] font-heading text-sm font-bold text-white">
                {siteConfig.logoMark}
              </span>
              <span className="font-heading text-lg font-bold text-[var(--heading)]">
                {siteConfig.name}
              </span>
            </Link>
            <p className="mt-4 max-w-sm leading-relaxed text-[var(--body)]">
              {siteConfig.tagline} General, restorative, orthodontic, and paediatric
              dental care across C-Scheme, Vaishali Nagar, and Mansarovar in Jaipur.
            </p>
            <p className="mt-3 text-xs text-[var(--muted)]">
              {siteConfig.registrationPlaceholder}
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[var(--border-strong)] bg-white px-3 py-1.5 text-xs font-medium text-[var(--heading)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                Instagram
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[var(--border-strong)] bg-white px-3 py-1.5 text-xs font-medium text-[var(--heading)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                Facebook
              </a>
              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[var(--border-strong)] bg-white px-3 py-1.5 text-xs font-medium text-[var(--heading)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                YouTube
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[var(--heading)]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[var(--primary)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/appointment"
                  className="font-medium text-[var(--primary)] hover:underline"
                >
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[var(--heading)]">
              Our Jaipur Centres
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {locations.map((loc) => (
                <div
                  key={loc.id}
                  className="rounded-xl border border-[var(--border)] bg-white p-4"
                >
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="font-heading font-semibold text-[var(--heading)] hover:text-[var(--primary)]"
                  >
                    {loc.shortName}
                  </Link>
                  <p className="mt-1.5 flex items-start gap-1.5 text-xs text-[var(--body)]">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                    <span>
                      {loc.addressLine1}, {loc.addressLine2}, {loc.city} {loc.pincode}
                    </span>
                  </p>
                  <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[var(--heading)]">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                    <a href={`tel:${loc.phone}`} className="hover:text-[var(--primary)]">
                      {loc.phoneDisplay}
                    </a>
                  </p>
                  <p className="mt-1.5 flex items-start gap-1.5 text-xs text-[var(--muted)]">
                    <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                    <span>{loc.hoursSummary}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[var(--border)] pt-6 text-xs text-[var(--muted)]">
          <p className="mb-2">{siteConfig.footerClinicalNote}</p>
          <p className="mb-4">{siteConfig.photoCreditsNote}</p>
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <p>
              © {year} {siteConfig.name} (Portfolio Demo). All rights reserved.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/privacy-policy" className="hover:text-[var(--primary)]">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-[var(--primary)]">
                Terms &amp; Conditions
              </Link>
              <Link href="/medical-disclaimer" className="hover:text-[var(--primary)]">
                Medical Disclaimer
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
