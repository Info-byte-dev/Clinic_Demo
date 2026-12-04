import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Calendar, CheckCircle2, Clock, MapPin } from "lucide-react";
import { doctors, getDoctorBySlug } from "@/data/doctors";
import { getLocationById } from "@/data/locations";
import { siteConfig } from "@/config/site";
import { buildPhysicianJsonLd } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ClinicImage } from "@/components/ui/ClinicImage";

export function generateStaticParams() {
  return doctors.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doctor = getDoctorBySlug(slug);
  if (!doctor) return { title: "Doctor Not Found" };

  return {
    title: `${doctor.name} – ${doctor.role}`,
    description: doctor.shortBio,
    openGraph: {
      title: `${doctor.name} | ${siteConfig.name}`,
      description: doctor.shortBio,
    },
  };
}

export default async function DoctorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doctor = getDoctorBySlug(slug);
  if (!doctor) notFound();

  const jsonLd = buildPhysicianJsonLd(doctor);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="bg-[var(--bg-mint)]/60 py-12 sm:py-16">
        <Container>
          <Link
            href="/doctors"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--primary)] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All Doctors</span>
          </Link>

          <div className="mt-6 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[var(--border)] bg-white shadow-md">
                <ClinicImage
                  src={doctor.image.src}
                  alt={doctor.image.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
                {doctor.role}
              </p>
              <h1 className="mt-2 text-3xl font-bold text-[var(--heading)] sm:text-4xl">
                {doctor.name}
              </h1>
              <p className="mt-2 text-base font-medium text-[var(--body)]">
                {doctor.qualification}
              </p>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {doctor.experienceYears} years experience · Languages:{" "}
                {doctor.languages.join(", ")} · Reg. No: {doctor.registrationNumber}
              </p>

              <p className="mt-4 text-base leading-relaxed text-[var(--body)]">
                {doctor.fullBio}
              </p>

              <div className="mt-6">
                <Button
                  href={`/appointment?doctor=${doctor.slug}&location=${doctor.opdSchedule[0]?.locationId ?? "c-scheme"}`}
                  size="lg"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Book Appointment with {doctor.name}</span>
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-14">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-[var(--heading)]">
                Clinical Focus Areas
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-[var(--body)]">
                {doctor.focusAreas.map((area) => (
                  <li key={area} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-6">
              <h2 className="text-xl font-semibold text-[var(--heading)]">
                Jaipur OPD Schedule
              </h2>
              <div className="mt-4 space-y-4">
                {doctor.opdSchedule.map((slot) => {
                  const loc = getLocationById(slot.locationId);
                  if (!loc) return null;
                  return (
                    <div
                      key={slot.locationId}
                      className="rounded-xl border border-[var(--border)] bg-[var(--bg-mint)]/40 p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Link
                          href={`/locations/${loc.slug}`}
                          className="inline-flex items-center gap-1.5 font-semibold text-[var(--heading)] hover:text-[var(--primary)]"
                        >
                          <MapPin className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                          <span>{loc.name}</span>
                        </Link>
                        <Button
                          href={`/appointment?doctor=${doctor.slug}&location=${loc.id}`}
                          size="sm"
                          variant="secondary"
                        >
                          Book Here
                        </Button>
                      </div>
                      <p className="mt-2 text-sm font-medium text-[var(--primary)]">
                        {slot.days}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1.5 text-sm text-[var(--body)]">
                        <Clock className="h-4 w-4" aria-hidden="true" />
                        <span>{slot.timings}</span>
                      </p>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>
        </Container>
      </section>
    </>
  );
}
