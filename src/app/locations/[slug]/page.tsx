import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  Car,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { locations, getLocationBySlug } from "@/data/locations";
import { getDoctorsByLocation } from "@/data/doctors";
import { treatments } from "@/data/treatments";
import { siteConfig } from "@/config/site";
import { buildWhatsappUrl } from "@/lib/clinic-utils";
import { buildClinicJsonLd } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ClinicImage } from "@/components/ui/ClinicImage";
import { AppointmentForm } from "@/components/forms/AppointmentForm";

export function generateStaticParams() {
  return locations.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) return { title: "Location Not Found" };

  return {
    title: `${location.name}, Jaipur`,
    description: `${location.name} at ${location.addressLine1}, ${location.addressLine2}, Jaipur. Hours: ${location.hoursSummary}.`,
  };
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) notFound();

  const locationDoctors = getDoctorsByLocation(location.id);
  const locationTreatments = treatments.filter((t) =>
    t.availableLocationIds.includes(location.id)
  );
  const jsonLd = buildClinicJsonLd(location);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="bg-[var(--bg-mint)]/60 py-12 sm:py-16">
        <Container>
          <Link
            href="/locations"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--primary)] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All Jaipur Locations</span>
          </Link>

          <div className="mt-6 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
                Jaipur Neighbourhood Centre
              </p>
              <h1 className="mt-2 text-3xl font-bold text-[var(--heading)] sm:text-4xl lg:text-5xl">
                {location.name}
              </h1>
              <p className="mt-3 flex items-start gap-2 text-base text-[var(--body)]">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                <span>
                  {location.addressLine1}, {location.addressLine2},{" "}
                  {location.city} – {location.pincode}
                </span>
              </p>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Landmark: {location.landmark}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button href={`tel:${location.phone}`}>
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {location.phoneDisplay}</span>
                </Button>
                <Button
                  href={buildWhatsappUrl(
                    location.whatsapp,
                    `Hello ${siteConfig.name} (${location.shortName}), I would like to book an appointment.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Centre</span>
                </Button>
                <Button
                  href={location.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  <span>Directions</span>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-[var(--border)] bg-white shadow-md">
                <ClinicImage
                  src={location.image.src}
                  alt={location.image.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-14">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Details & Map */}
            <div className="space-y-8 lg:col-span-6">
              <Card className="p-6">
                <h2 className="text-xl font-semibold text-[var(--heading)]">
                  Hours, Contact &amp; Parking
                </h2>
                <div className="mt-4 space-y-3 text-sm text-[var(--body)]">
                  {location.schedule.map((s) => (
                    <div key={s.days} className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-2">
                      <span className="font-medium text-[var(--heading)]">{s.days}</span>
                      <span>{s.hours}</span>
                    </div>
                  ))}
                  <p className="flex items-center gap-2 pt-1">
                    <Mail className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                    <a href={`mailto:${location.email}`} className="hover:text-[var(--primary)]">
                      {location.email}
                    </a>
                  </p>
                  <p className="flex items-start gap-2">
                    <Car className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                    <span>{location.parkingInfo}</span>
                  </p>
                </div>

                <h3 className="mt-6 text-base font-semibold text-[var(--heading)]">
                  Centre Highlights
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[var(--body)]">
                  {location.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="overflow-hidden">
                <iframe
                  title={`Map for ${location.name}`}
                  src={location.mapEmbedUrl}
                  className="h-72 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </Card>

              <Card className="p-6">
                <h2 className="text-xl font-semibold text-[var(--heading)]">
                  Doctors Available at {location.shortName}
                </h2>
                <div className="mt-4 space-y-4">
                  {locationDoctors.map((doc) => {
                    const slot = doc.opdSchedule.find(
                      (s) => s.locationId === location.id
                    );
                    return (
                      <div
                        key={doc.slug}
                        className="flex flex-col justify-between gap-3 rounded-xl border border-[var(--border)] p-4 sm:flex-row sm:items-center"
                      >
                        <div>
                          <Link
                            href={`/doctors/${doc.slug}`}
                            className="font-semibold text-[var(--heading)] hover:text-[var(--primary)]"
                          >
                            {doc.name}
                          </Link>
                          <p className="text-xs text-[var(--primary)]">{doc.role}</p>
                          {slot && (
                            <p className="mt-1 flex items-center gap-1.5 text-xs text-[var(--body)]">
                              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>
                                {slot.days} · {slot.timings}
                              </span>
                            </p>
                          )}
                        </div>
                        <Button
                          href={`/appointment?location=${location.id}&doctor=${doc.slug}`}
                          size="sm"
                          variant="secondary"
                        >
                          Book
                        </Button>
                      </div>
                    );
                  })}
                </div>
              </Card>

              <Card className="p-6">
                <h2 className="text-xl font-semibold text-[var(--heading)]">
                  Treatments Available Here
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {locationTreatments.map((t) => (
                    <Link
                      key={t.slug}
                      href={`/treatments/${t.slug}`}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg-mint)]/50 px-3 py-1.5 text-xs font-medium text-[var(--heading)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
                    >
                      {t.name}
                    </Link>
                  ))}
                </div>
              </Card>
            </div>

            {/* Location-Specific Appointment Form */}
            <div className="lg:col-span-6">
              <Card className="p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-[var(--heading)]">
                  Request an Appointment at {location.shortName}
                </h2>
                <p className="mt-2 text-sm text-[var(--body)]">
                  Your request goes directly to our {location.shortName} front
                  desk. We will confirm your time by call or WhatsApp.
                </p>
                <div className="mt-6">
                  <AppointmentForm defaultLocationId={location.id} lockLocation />
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
