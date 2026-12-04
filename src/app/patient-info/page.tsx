import React from "react";
import type { Metadata } from "next";
import {
  ClipboardList,
  CalendarCheck,
  CreditCard,
  ShieldCheck,
  Smile,
  Baby,
  CheckCircle2,
} from "lucide-react";
import { faqs } from "@/data/faqs";
import { siteConfig } from "@/config/site";
import { buildFaqJsonLd } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Patient Information & FAQs",
  description:
    "First-visit guide, what to bring, appointment request process, in-clinic payment methods, patient rights, and dental care tips.",
};

export default function PatientInfoPage() {
  const faqJsonLd = buildFaqJsonLd(faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="bg-[var(--bg-mint)]/60 py-14 sm:py-18">
        <Container>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--primary)]">
              Patient Guide
            </p>
            <h1 className="mt-2 text-3xl font-bold text-[var(--heading)] sm:text-5xl">
              Everything to know before your visit
            </h1>
            <p className="mt-4 text-base text-[var(--body)] sm:text-lg">
              Clear, practical information on first-visit check-ups, how
              appointment requests work, in-clinic payments, and everyday oral care.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-14">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="p-6">
              <ClipboardList className="h-6 w-6 text-[var(--primary)]" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-semibold text-[var(--heading)]">
                What to Expect on Your First Visit
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--body)]">
                Plan for 30–45 minutes. Your dentist reviews your medical history,
                listens to your goals or discomfort, performs a gentle examination,
                and shares a written treatment plan with clear cost estimates.
              </p>
            </Card>

            <Card className="p-6">
              <CheckCircle2 className="h-6 w-6 text-[var(--primary)]" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-semibold text-[var(--heading)]">
                What to Bring
              </h2>
              <ul className="mt-2 space-y-1.5 text-sm text-[var(--body)]">
                <li>• Any government photo ID</li>
                <li>• List of current medications or allergies</li>
                <li>• Previous dental X-rays or prescriptions (if available)</li>
                <li>• For children: a favourite comfort item if helpful</li>
              </ul>
            </Card>

            <Card className="p-6">
              <CalendarCheck className="h-6 w-6 text-[var(--primary)]" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-semibold text-[var(--heading)]">
                Requests, Cancellations &amp; Rescheduling
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--body)]">
                Online submissions are appointment requests—our desk confirms your
                slot by phone or WhatsApp. If your plans change, please inform us
                at least 4 hours ahead so another patient can use the time.
              </p>
            </Card>

            <Card className="p-6">
              <CreditCard className="h-6 w-6 text-[var(--primary)]" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-semibold text-[var(--heading)]">
                Payment Methods at the Clinic
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--body)]">
                We do not take online payments on this website. All consultation
                and treatment fees are paid in person at the reception desk via
                UPI, debit/credit card, or cash, with an itemised receipt.
              </p>
            </Card>

            <Card className="p-6">
              <ShieldCheck className="h-6 w-6 text-[var(--primary)]" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-semibold text-[var(--heading)]">
                Insurance &amp; Reimbursement Info
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--body)]">
                Routine dental procedures are generally not covered under standard
                Indian health policies unless specified in corporate or OPD riders.
                We provide stamped clinical bills and prescriptions for reimbursement
                claims where applicable.
              </p>
            </Card>

            <Card className="p-6">
              <Smile className="h-6 w-6 text-[var(--primary)]" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-semibold text-[var(--heading)]">
                Your Patient Rights
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--body)]">
                You have the right to clear explanations of your diagnosis,
                alternative treatment options, expected fees before starting,
                privacy of your records, and the freedom to pause during any visit.
              </p>
            </Card>
          </div>

          {/* Static Dental Care Tips */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Card className="bg-[var(--bg-mint)]/40 p-6">
              <div className="flex items-center gap-2">
                <Smile className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
                <h2 className="text-xl font-semibold text-[var(--heading)]">
                  Everyday Dental Care Tips for Adults
                </h2>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-[var(--body)]">
                <li>• Brush twice daily for two minutes using a soft-bristled brush.</li>
                <li>• Clean between teeth once a day with floss or interdental brushes.</li>
                <li>• Rinse with plain water after tea, coffee, or sweet snacks.</li>
                <li>• Avoid using teeth to open packets or chew ice.</li>
              </ul>
            </Card>

            <Card className="bg-[var(--bg-mint)]/40 p-6">
              <div className="flex items-center gap-2">
                <Baby className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
                <h2 className="text-xl font-semibold text-[var(--heading)]">
                  Dental Care Tips for Children
                </h2>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-[var(--body)]">
                <li>• Schedule a first check-up around age 1 or when the first tooth appears.</li>
                <li>• Use a rice-grain smear of fluoride paste under age 3, pea-sized from 3–6.</li>
                <li>• Supervise brushing until your child can tie their own shoelaces reliably.</li>
                <li>• Keep sticky sweets limited to mealtimes rather than frequent snacking.</li>
              </ul>
            </Card>
          </div>

          {/* General FAQ Accordion */}
          <div className="mx-auto mt-14 max-w-4xl">
            <h2 className="mb-6 text-center text-2xl font-bold text-[var(--heading)] sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <Accordion items={faqs} />
          </div>

          <div className="mt-12 text-center">
            <Button href="/appointment" size="lg">
              Request an Appointment
            </Button>
            <p className="mx-auto mt-4 max-w-2xl text-xs text-[var(--muted)]">
              {siteConfig.medicalDisclaimer}
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
