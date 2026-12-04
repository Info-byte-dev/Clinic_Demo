import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy template for ${siteConfig.name} (Portfolio Demo).`,
};

export default function PrivacyPolicyPage() {
  return (
    <section className="py-14 sm:py-20">
      <Container className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
          Editable Template · Portfolio Demo
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[var(--heading)] sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs text-[var(--muted)]">
          Last updated: December 2026 · Replace bracketed clinic details before live deployment.
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[var(--body)] sm:text-base">
          <div>
            <h2 className="text-xl font-semibold text-[var(--heading)]">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit an appointment request or contact form on this
              website, we collect your name, mobile number, optional email
              address, preferred Jaipur centre, and any symptoms or notes you
              voluntarily share.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-[var(--heading)]">
              2. How We Use Your Details
            </h2>
            <p className="mt-2">
              Your details are used solely to respond to your enquiry, coordinate
              and confirm your dental appointment request by phone or WhatsApp,
              and send an optional confirmation email if provided. This demo
              website does not store submissions in a database.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-[var(--heading)]">
              3. Data Sharing &amp; Security
            </h2>
            <p className="mt-2">
              We do not sell or rent patient contact details to third parties.
              Form submissions are transmitted securely to the clinic&apos;s
              designated notification email.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-[var(--heading)]">
              4. Contact
            </h2>
            <p className="mt-2">
              For privacy questions or to update your contact preferences, email{" "}
              <a
                href={`mailto:${siteConfig.mainEmail}`}
                className="font-medium text-[var(--primary)] hover:underline"
              >
                {siteConfig.mainEmail}
              </a>
              .
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
