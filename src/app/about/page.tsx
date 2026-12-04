import React from "react";
import type { Metadata } from "next";
import { ShieldCheck, ScanLine, HeartHandshake, Sparkles, Calendar } from "lucide-react";
import { siteConfig } from "@/config/site";
import { galleryItems } from "@/data/gallery";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ClinicImage } from "@/components/ui/ClinicImage";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.name} in Jaipur — our care philosophy, sterilisation standards, digital dental equipment, and three neighbourhood centres.`,
};

const equipmentList = [
  {
    title: "Low-Dose Digital X-Rays (RVG)",
    description:
      "Produces clear diagnostic images within seconds while keeping radiation exposure minimal.",
  },
  {
    title: "3D Intraoral Scanner",
    description:
      "Captures digital tooth impressions for crowns and aligners without traditional putty trays where clinically suitable.",
  },
  {
    title: "Ultrasonic Scaling & Endodontic Motors",
    description:
      "Supports gentle plaque removal and precise root canal cleaning with controlled torque.",
  },
  {
    title: "Class-B Vacuum Autoclave",
    description:
      "Sterilises wrapped dental instruments using multi-cycle vacuum steam sterilisation.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-[var(--bg-mint)]/60 py-14 sm:py-20">
        <Container>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--primary)]">
              About Our Clinic
            </p>
            <h1 className="mt-2 text-3xl font-bold text-[var(--heading)] sm:text-5xl">
              Thoughtful dentistry built around patient comfort
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--body)] sm:text-lg">
              {siteConfig.name} is a fictional multi-location dental practice
              designed for Jaipur families. Our goal is straightforward: replace
              rushed, clinical experiences with calm conversations, clear treatment
              plans, and dependable hygiene.
            </p>
            <p className="mt-3 text-xs font-medium text-[var(--muted)]">
              {siteConfig.registrationPlaceholder}
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="grid gap-8 md:grid-cols-3">
            <Card className="p-6">
              <HeartHandshake className="h-6 w-6 text-[var(--primary)]" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-semibold text-[var(--heading)]">
                Our Care Philosophy
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--body)]">
                Every appointment begins by listening. We explain findings using
                digital images on screen and outline conservative options before
                recommending any procedure.
              </p>
            </Card>

            <Card className="p-6">
              <ShieldCheck className="h-6 w-6 text-[var(--primary)]" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-semibold text-[var(--heading)]">
                Hygiene &amp; Safety Standards
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--body)]">
                Reusable instruments are cleaned ultrasonically, sealed in sterile
                pouches, and processed in a Class-B autoclave. Operatory surfaces
                are disinfected between every patient.
              </p>
            </Card>

            <Card className="p-6">
              <Sparkles className="h-6 w-6 text-[var(--primary)]" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-semibold text-[var(--heading)]">
                Transparent Fees
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--body)]">
                You receive a clear written estimate prior to starting care.
                Consultation and treatment fees are paid in person at the clinic
                after your visit.
              </p>
            </Card>
          </div>
        </Container>
      </section>

      <section className="bg-[var(--bg-mint)]/40 py-16">
        <Container>
          <SectionHeading
            eyebrow="Technology & Equipment"
            title="Diagnostic clarity without unnecessary complexity"
            description="Generic overview of the equipment used across our Jaipur centres to make check-ups comfortable and predictable."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {equipmentList.map((eq) => (
              <Card key={eq.title} className="flex items-start gap-4 p-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-mint)] text-[var(--primary)]">
                  <ScanLine className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[var(--heading)]">
                    {eq.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--body)]">{eq.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <SectionHeading
            eyebrow="Inside Our Centres"
            title="Calm spaces across Jaipur"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item) => (
              <Card key={item.id} className="overflow-hidden">
                <div className="relative aspect-[16/10] bg-[var(--bg-mint)]">
                  <ClinicImage
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-[var(--heading)]">{item.title}</h3>
                  <p className="mt-1 text-sm text-[var(--body)]">{item.caption}</p>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button href="/appointment" size="lg">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Book an Appointment</span>
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
