import React from "react";
import type { Metadata } from "next";
import { Phone, MessageCircle, Clock, ShieldCheck } from "lucide-react";
import { locations } from "@/data/locations";
import { siteConfig } from "@/config/site";
import { buildWhatsappUrl } from "@/lib/clinic-utils";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { AppointmentForm } from "@/components/forms/AppointmentForm";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description: `Request a dental appointment at ${siteConfig.name} in C-Scheme, Vaishali Nagar, or Mansarovar, Jaipur.`,
};

export default async function AppointmentPage({
  searchParams,
}: {
  searchParams: Promise<{
    location?: string;
    doctor?: string;
    treatment?: string;
    name?: string;
    phone?: string;
    date?: string;
  }>;
}) {
  const params = await searchParams;

  return (
    <>
      <section className="bg-[var(--bg-mint)]/60 py-12 sm:py-16">
        <Container>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--primary)]">
              Appointment Request
            </p>
            <h1 className="mt-2 text-3xl font-bold text-[var(--heading)] sm:text-5xl">
              Request your dental visit
            </h1>
            <p className="mt-3 text-base text-[var(--body)] sm:text-lg">
              Choose your preferred Jaipur centre, doctor, and time slot. Our
              reception team will call or message you on WhatsApp to confirm.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Card className="p-6 sm:p-8">
                <AppointmentForm
                  defaultLocationId={params.location}
                  defaultDoctorSlug={params.doctor}
                  defaultTreatment={params.treatment}
                  defaultName={params.name}
                  defaultPhone={params.phone}
                  defaultDate={params.date}
                />
              </Card>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <Card className="bg-[var(--bg-mint)]/50 p-6">
                <h2 className="text-lg font-semibold text-[var(--heading)]">
                  Prefer to call or WhatsApp?
                </h2>
                <p className="mt-1.5 text-sm text-[var(--body)]">
                  Speak directly with reception for urgent toothache or same-day
                  availability.
                </p>
                <div className="mt-4 space-y-3">
                  {locations.map((loc) => (
                    <div
                      key={loc.id}
                      className="rounded-xl border border-[var(--border)] bg-white p-3.5 text-sm"
                    >
                      <p className="font-semibold text-[var(--heading)]">
                        {loc.name}
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-[var(--muted)]">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{loc.hoursSummary}</span>
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        <a
                          href={`tel:${loc.phone}`}
                          className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-mint)] px-3 py-1 text-xs font-semibold text-[var(--primary)] hover:bg-[var(--bg-mint-strong)]"
                        >
                          <Phone className="h-3 w-3" aria-hidden="true" />
                          <span>Call</span>
                        </a>
                        <a
                          href={buildWhatsappUrl(
                            loc.whatsapp,
                            `Hello ${siteConfig.name} (${loc.shortName}), I would like to book an appointment.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full bg-[#1f8b4c] px-3 py-1 text-xs font-semibold text-white hover:bg-[#19743f]"
                        >
                          <MessageCircle className="h-3 w-3" aria-hidden="true" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                  <div className="text-xs leading-relaxed text-[var(--body)]">
                    <p className="font-semibold text-[var(--heading)]">
                      In-person payment only
                    </p>
                    <p className="mt-1">
                      No online payment is collected on this site. Consultation
                      and treatment fees are shared transparently at the clinic
                      and paid in person.
                    </p>
                  </div>
                </div>
              </Card>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
