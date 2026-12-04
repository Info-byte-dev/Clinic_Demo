import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions template for ${siteConfig.name} (Portfolio Demo).`,
};

export default function TermsPage() {
  return (
    <section className="py-14 sm:py-20">
      <Container className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
          Editable Template · Portfolio Demo
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[var(--heading)] sm:text-4xl">
          Terms &amp; Conditions
        </h1>
        <p className="mt-2 text-xs text-[var(--muted)]">
          Last updated: December 2026
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[var(--body)] sm:text-base">
          <div>
            <h2 className="text-xl font-semibold text-[var(--heading)]">
              1. Appointment Requests
            </h2>
            <p className="mt-2">
              Submitting an online form sends an appointment request only. An
              appointment is confirmed only after our reception desk contacts you
              by phone call or WhatsApp with a specific time.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-[var(--heading)]">
              2. Clinical Examination &amp; Fees
            </h2>
            <p className="mt-2">
              All treatment plans, durations, and fee estimates are provided after
              an in-person clinical examination. Consultation and treatment fees
              are payable in person at the clinic.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-[var(--heading)]">
              3. Demo Website Notice
            </h2>
            <p className="mt-2">
              This website is a portfolio demonstration for a hypothetical dental
              clinic in Jaipur. Names, registration numbers, addresses, and phone
              numbers are placeholders.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
