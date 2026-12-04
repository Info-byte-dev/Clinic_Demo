import React from "react";
import type { Metadata } from "next";
import { Calendar, Clock, MapPin } from "lucide-react";
import { doctors } from "@/data/doctors";
import { getLocationById } from "@/data/locations";
import { siteConfig } from "@/config/site";
import { buildAllPhysiciansJsonLd } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ClinicImage } from "@/components/ui/ClinicImage";

export const metadata: Metadata = {
  title: "Our Doctors",
  description: `Meet the fictional specialist dental team at ${siteConfig.name} across C-Scheme, Vaishali Nagar, and Mansarovar in Jaipur.`,
};

export default function DoctorsPage() {
  const jsonLd = buildAllPhysiciansJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="bg-[var(--bg-mint)]/60 py-14 sm:py-18">
        <Container>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--primary)]">
              Clinical Team (Demo Profiles)
            </p>
            <h1 className="mt-2 text-3xl font-bold text-[var(--heading)] sm:text-5xl">
              Experienced, approachable specialists
            </h1>
            <p className="mt-4 text-base text-[var(--body)] sm:text-lg">
              Our three fictional specialist dentists collaborate across Jaipur so
              preventive, orthodontic, restorative, and children&apos;s care are
              smoothly coordinated.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-18">
        <Container>
          <div className="space-y-8">
            {doctors.map((doctor) => (
              <Card key={doctor.slug} className="overflow-hidden p-6 sm:p-8">
                <div className="grid gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[var(--bg-mint)]">
                      <ClinicImage
                        src={doctor.image.src}
                        alt={doctor.image.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col lg:col-span-8">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h2 className="text-2xl font-bold text-[var(--heading)]">
                          {doctor.name}
                        </h2>
                        <p className="text-sm font-semibold text-[var(--primary)]">
                          {doctor.role}
                        </p>
                        <p className="mt-1 text-sm text-[var(--body)]">
                          {doctor.qualification} · {doctor.experienceYears} years experience
                        </p>
                        <p className="mt-0.5 text-xs text-[var(--muted)]">
                          Dental Council Reg. No: {doctor.registrationNumber}
                        </p>
                      </div>
                      <Button
                        href={`/appointment?doctor=${doctor.slug}&location=${doctor.opdSchedule[0]?.locationId ?? "c-scheme"}`}
                      >
                        <Calendar className="h-4 w-4" aria-hidden="true" />
                        <span>Book with {doctor.name.split(" ").slice(0, 2).join(" ")}</span>
                      </Button>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[var(--body)] sm:text-base">
                      {doctor.shortBio}
                    </p>

                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      {doctor.opdSchedule.map((slot) => {
                        const loc = getLocationById(slot.locationId);
                        return (
                          <div
                            key={slot.locationId}
                            className="rounded-xl border border-[var(--border)] bg-[var(--bg-mint)]/40 p-3.5 text-sm"
                          >
                            <p className="flex items-center gap-1.5 font-semibold text-[var(--heading)]">
                              <MapPin className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                              <span>{loc?.name}</span>
                            </p>
                            <p className="mt-1 text-xs font-medium text-[var(--primary)]">
                              {slot.days}
                            </p>
                            <p className="mt-0.5 flex items-center gap-1 text-xs text-[var(--body)]">
                              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{slot.timings}</span>
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-5">
                      <Button href={`/doctors/${doctor.slug}`} variant="outline" size="sm">
                        View Full Profile &amp; Focus Areas
                      </Button>
                    </div>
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
