import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { treatments } from "@/data/treatments";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ClinicImage } from "@/components/ui/ClinicImage";

export const metadata: Metadata = {
  title: "Dental Treatments",
  description: `Explore preventive, restorative, orthodontic, cosmetic, surgical, and paediatric dental treatments at ${siteConfig.name} in Jaipur.`,
};

export default function TreatmentsPage() {
  return (
    <>
      <section className="bg-[var(--bg-mint)]/60 py-14 sm:py-18">
        <Container>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--primary)]">
              Treatments &amp; Services
            </p>
            <h1 className="mt-2 text-3xl font-bold text-[var(--heading)] sm:text-5xl">
              Clear, step-by-step dental care
            </h1>
            <p className="mt-4 text-base text-[var(--body)] sm:text-lg">
              Select any treatment below to read who it is for, what happens at
              each visit, typical duration, and aftercare guidance. All treatment
              plans are confirmed only after an in-person examination.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-18">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {treatments.map((treatment) => (
              <Card key={treatment.slug} hoverLift className="flex flex-col overflow-hidden">
                <div className="relative aspect-[16/10] w-full bg-[var(--bg-mint)]">
                  <ClinicImage
                    src={treatment.image.src}
                    alt={treatment.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[var(--bg-mint)] px-2.5 py-0.5 text-xs font-semibold text-[var(--primary)]">
                      {treatment.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[var(--muted)]">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {treatment.visits}
                    </span>
                  </div>
                  <h2 className="mt-3 text-xl font-semibold text-[var(--heading)]">
                    {treatment.name}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--body)]">
                    {treatment.summary}
                  </p>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                    <Link
                      href={`/treatments/${treatment.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)] hover:underline"
                    >
                      <span>View details</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Button
                      href={`/appointment?treatment=${encodeURIComponent(treatment.name)}`}
                      size="sm"
                      variant="secondary"
                    >
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Book</span>
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
