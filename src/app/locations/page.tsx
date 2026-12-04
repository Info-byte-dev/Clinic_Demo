import React from "react";
import type { Metadata } from "next";
import { MapPin, Phone, Clock, MessageCircle, Calendar } from "lucide-react";
import { locations } from "@/data/locations";
import { siteConfig } from "@/config/site";
import { buildWhatsappUrl } from "@/lib/clinic-utils";
import { buildClinicJsonLd } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ClinicImage } from "@/components/ui/ClinicImage";

export const metadata: Metadata = {
  title: "Locations in Jaipur",
  description: `Visit ${siteConfig.name} at C-Scheme, Vaishali Nagar, or Mansarovar in Jaipur, Rajasthan.`,
};

export default function LocationsPage() {
  const jsonLd = buildClinicJsonLd();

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
              Jaipur Locations
            </p>
            <h1 className="mt-2 text-3xl font-bold text-[var(--heading)] sm:text-5xl">
              Three calm centres across Jaipur
            </h1>
            <p className="mt-4 text-base text-[var(--body)] sm:text-lg">
              Each centre follows the same sterilisation protocols, digital
              record-keeping, and unhurried consultation approach. Addresses and
              phone numbers below are demo placeholders.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-18">
        <Container>
          <div className="grid gap-8 lg:grid-cols-3">
            {locations.map((loc) => (
              <Card key={loc.id} hoverLift className="flex flex-col overflow-hidden">
                <div className="relative aspect-[16/10] bg-[var(--bg-mint)]">
                  <ClinicImage
                    src={loc.image.src}
                    alt={loc.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-2xl font-bold text-[var(--heading)]">
                    {loc.name}
                  </h2>
                  <p className="mt-2 flex items-start gap-2 text-sm text-[var(--body)]">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                    <span>
                      {loc.addressLine1}, {loc.addressLine2}, {loc.city} {loc.pincode}
                    </span>
                  </p>
                  <p className="mt-2 flex items-start gap-2 text-sm text-[var(--body)]">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                    <span>{loc.hoursSummary}</span>
                  </p>
                  <p className="mt-2 flex items-center gap-2 text-sm font-medium text-[var(--heading)]">
                    <Phone className="h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                    <a href={`tel:${loc.phone}`} className="hover:text-[var(--primary)]">
                      {loc.phoneDisplay}
                    </a>
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2.5 pt-2">
                    <Button href={`/locations/${loc.slug}`} variant="outline" size="sm">
                      View Centre
                    </Button>
                    <Button href={`/appointment?location=${loc.id}`} size="sm">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Book</span>
                    </Button>
                    <Button
                      href={buildWhatsappUrl(
                        loc.whatsapp,
                        `Hello ${siteConfig.name} (${loc.shortName}), I would like to book an appointment.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                      size="sm"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>WhatsApp</span>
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
