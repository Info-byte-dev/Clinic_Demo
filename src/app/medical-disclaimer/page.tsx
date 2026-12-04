import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Medical Disclaimer",
  description: `Medical Disclaimer for ${siteConfig.name}.`,
};

export default function MedicalDisclaimerPage() {
  return (
    <section className="py-14 sm:py-20">
      <Container className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
          Important Clinical Notice
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[var(--heading)] sm:text-4xl">
          Medical Disclaimer
        </h1>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[var(--body)] sm:text-base">
          <p>{siteConfig.medicalDisclaimer}</p>
          <p>
            Descriptions of dental procedures (including root canal treatment,
            dental implants, clear aligners, teeth whitening, and paediatric care)
            are general educational summaries. Individual healing times, number
            of visits, and clinical outcomes vary from patient to patient based
            on oral health, bone and gum condition, and medical history.
          </p>
          <p>
            If you are experiencing severe facial swelling, uncontrolled bleeding,
            or acute dental trauma, please seek prompt in-person emergency dental
            or medical attention rather than waiting for an online form reply.
          </p>
        </div>
      </Container>
    </section>
  );
}
