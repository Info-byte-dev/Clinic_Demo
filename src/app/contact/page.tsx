import React from "react";
import type { Metadata } from "next";
import { AlertCircle, Clock, Mail, MapPin, Phone } from "lucide-react";
import { locations } from "@/data/locations";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${siteConfig.name} in Jaipur. Send a message, view clinic addresses, or reach our dental emergency helpline.`,
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-[var(--bg-mint)]/60 py-14 sm:py-18">
        <Container>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--primary)]">
              Contact &amp; Enquiries
            </p>
            <h1 className="mt-2 text-3xl font-bold text-[var(--heading)] sm:text-5xl">
              We&apos;re here to answer your questions
            </h1>
            <p className="mt-4 text-base text-[var(--body)] sm:text-lg">
              Have a question about a treatment, parking, or bringing a child for
              their first visit? Send us a note or call your nearest Jaipur centre.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-14">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Card className="p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-[var(--heading)]">
                  Send a Message
                </h2>
                <p className="mt-1.5 text-sm text-[var(--body)]">
                  Messages are delivered to our main reception desk ({siteConfig.mainEmail}).
                </p>
                <div className="mt-6">
                  <ContactForm />
                </div>
              </Card>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <Card className="border-amber-200 bg-[var(--accent-soft)] p-6">
                <div className="flex items-start gap-3">
                  <AlertCircle className="mt-0.5 h-6 w-6 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <div>
                    <h2 className="text-lg font-bold text-[var(--heading)]">
                      Dental Emergency Helpline
                    </h2>
                    <p className="mt-1 text-sm text-[var(--body)]">
                      For sudden severe toothache, swelling, or dental injury
                      during clinic hours, call our emergency desk:
                    </p>
                    <a
                      href={`tel:${siteConfig.emergencyPhone}`}
                      className="mt-2 inline-flex items-center gap-2 text-base font-bold text-[var(--primary)] hover:underline"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>{siteConfig.emergencyPhoneDisplay}</span>
                    </a>
                  </div>
                </div>
              </Card>

              {locations.map((loc) => (
                <Card key={loc.id} className="p-5">
                  <h3 className="text-lg font-semibold text-[var(--heading)]">
                    {loc.name}
                  </h3>
                  <p className="mt-1.5 flex items-start gap-2 text-sm text-[var(--body)]">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                    <span>
                      {loc.addressLine1}, {loc.addressLine2}, {loc.city} {loc.pincode}
                    </span>
                  </p>
                  <p className="mt-1.5 flex items-center gap-2 text-sm text-[var(--body)]">
                    <Phone className="h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                    <a href={`tel:${loc.phone}`} className="font-medium hover:text-[var(--primary)]">
                      {loc.phoneDisplay}
                    </a>
                  </p>
                  <p className="mt-1.5 flex items-center gap-2 text-sm text-[var(--body)]">
                    <Mail className="h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                    <span>{loc.email}</span>
                  </p>
                  <p className="mt-1.5 flex items-center gap-2 text-xs text-[var(--muted)]">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                    <span>{loc.hoursSummary}</span>
                  </p>
                </Card>
              ))}
            </div>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-[var(--border)] bg-white">
            <iframe
              title="Aanya Dental Care C-Scheme Jaipur Map"
              src={locations[0].mapEmbedUrl}
              className="h-80 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
