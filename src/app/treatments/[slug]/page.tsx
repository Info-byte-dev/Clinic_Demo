import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Calendar, CheckCircle2, Clock, MapPin } from "lucide-react";
import { treatments, getTreatmentBySlug } from "@/data/treatments";
import { getLocationById } from "@/data/locations";
import { siteConfig } from "@/config/site";
import { buildFaqJsonLd } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { ClinicImage } from "@/components/ui/ClinicImage";

export function generateStaticParams() {
  return treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);
  if (!treatment) return { title: "Treatment Not Found" };

  return {
    title: treatment.name,
    description: treatment.summary,
    openGraph: {
      title: `${treatment.name} | ${siteConfig.name}`,
      description: treatment.summary,
    },
  };
}

export default async function TreatmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);
  if (!treatment) notFound();

  const faqJsonLd = buildFaqJsonLd(treatment.faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="bg-[var(--bg-mint)]/60 py-12 sm:py-16">
        <Container>
          <Link
            href="/treatments"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--primary)] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All Treatments</span>
          </Link>

          <div className="mt-6 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
                {treatment.category}
              </span>
              <h1 className="mt-3 text-3xl font-bold text-[var(--heading)] sm:text-4xl lg:text-5xl">
                {treatment.name}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[var(--body)] sm:text-lg">
                {treatment.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-4 text-sm text-[var(--heading)]">
                <span className="inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 shadow-xs">
                  <Clock className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                  <strong>Duration:</strong> {treatment.duration}
                </span>
                <span className="inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 shadow-xs">
                  <Calendar className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                  <strong>Typical Visits:</strong> {treatment.visits}
                </span>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button
                  href={`/appointment?treatment=${encodeURIComponent(treatment.name)}`}
                  size="lg"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Book Consultation</span>
                </Button>
                <Button href={`tel:${siteConfig.mainPhone}`} variant="outline" size="lg">
                  Call Clinic
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[var(--border)] bg-white shadow-md">
                <ClinicImage
                  src={treatment.image.src}
                  alt={treatment.image.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-18">
        <Container>
          <div className="grid gap-8 lg:grid-cols-3">
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-[var(--heading)]">
                Who It Is For
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-[var(--body)]">
                {treatment.whoIsItFor.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-6">
              <h2 className="text-xl font-semibold text-[var(--heading)]">
                What to Expect Step by Step
              </h2>
              <ol className="mt-4 space-y-3 text-sm text-[var(--body)]">
                {treatment.steps.map((step, index) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--bg-mint)] text-xs font-bold text-[var(--primary)]">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </Card>

            <Card className="p-6">
              <h2 className="text-xl font-semibold text-[var(--heading)]">
                Aftercare Guidance
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-[var(--body)]">
                {treatment.aftercare.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <div className="mt-10 rounded-2xl border border-[var(--border)] bg-[var(--bg-mint)]/40 p-6">
            <h2 className="text-lg font-semibold text-[var(--heading)]">
              Available at these Jaipur centres
            </h2>
            <div className="mt-3 flex flex-wrap gap-3">
              {treatment.availableLocationIds.map((locId) => {
                const loc = getLocationById(locId);
                if (!loc) return null;
                return (
                  <Link
                    key={loc.id}
                    href={`/locations/${loc.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-white px-4 py-2 text-sm font-medium text-[var(--heading)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
                  >
                    <MapPin className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                    <span>{loc.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          {treatment.faqs.length > 0 && (
            <div className="mt-12 max-w-3xl">
              <h2 className="mb-4 text-2xl font-semibold text-[var(--heading)]">
                Questions about {treatment.name}
              </h2>
              <Accordion items={treatment.faqs} />
            </div>
          )}

          <p className="mt-8 text-xs text-[var(--muted)]">
            {siteConfig.medicalDisclaimer}
          </p>
        </Container>
      </section>
    </>
  );
}
