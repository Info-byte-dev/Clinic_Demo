import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Calendar,
  Phone,
  ShieldCheck,
  Sparkles,
  HeartHandshake,
  ScanLine,
  FileText,
  Baby,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle2,
  Quote,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { locations, getLocationById } from "@/data/locations";
import { treatments } from "@/data/treatments";
import { doctors } from "@/data/doctors";
import { testimonials } from "@/data/testimonials";
import { faqs } from "@/data/faqs";
import { buildClinicJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Accordion } from "@/components/ui/Accordion";
import { ClinicImage } from "@/components/ui/ClinicImage";
import { QuickAppointmentStrip } from "@/components/forms/QuickAppointmentStrip";

export const metadata: Metadata = {
  title: `${siteConfig.name} | Calm Dental Care in Jaipur`,
  description:
    "Multi-location dental clinic in C-Scheme, Vaishali Nagar, and Mansarovar, Jaipur. General, cosmetic, orthodontic, and paediatric dentistry.",
};

const whyChooseUs = [
  {
    icon: HeartHandshake,
    title: "Gentle, Unhurried Care",
    description:
      "We listen first, explain every step in plain language, and pause whenever you need a break.",
  },
  {
    icon: ShieldCheck,
    title: "Class-B Sterilisation",
    description:
      "Individually pouched instruments, ultrasonic cleaning, and strict autoclave cycles between every patient.",
  },
  {
    icon: ScanLine,
    title: "Modern Digital Equipment",
    description:
      "Low-dose digital X-rays and intraoral scanning for clearer diagnostics and comfortable check-ups.",
  },
  {
    icon: FileText,
    title: "Transparent Treatment Plans",
    description:
      "Written options and itemised fee estimates shared before any procedure begins. Fees are paid in person.",
  },
  {
    icon: Baby,
    title: "Child-Friendly Approach",
    description:
      "Dedicated paediatric care using calm tell-show-do visits so children build positive habits early.",
  },
  {
    icon: MapPin,
    title: "3 Convenient Jaipur Centres",
    description:
      "Visit us in C-Scheme, Vaishali Nagar, or Mansarovar with unified digital records across branches.",
  },
];

const firstVisitSteps = [
  {
    step: "01",
    title: "Request Your Preferred Slot",
    description:
      "Choose your Jaipur centre, preferred doctor, and time slot online or via WhatsApp. Our desk confirms by call or message.",
  },
  {
    step: "02",
    title: "Calm Consultation & Digital Exam",
    description:
      "Meet your dentist, share any sensitivity or concerns, and review digital X-rays together only if clinically needed.",
  },
  {
    step: "03",
    title: "Clear Options Before Treatment",
    description:
      "Receive a straightforward written plan with timelines and fees—no pressure to decide on the spot.",
  },
];

export default function HomePage() {
  const clinicJsonLd = buildClinicJsonLd();
  const faqPreview = faqs.slice(0, 4);
  const faqJsonLd = buildFaqJsonLd(faqPreview);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([...clinicJsonLd, faqJsonLd]),
        }}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[var(--bg-mint)]/80 via-[var(--bg-canvas)] to-[var(--bg-canvas)] pb-12 pt-10 sm:pb-16 sm:pt-14 lg:pt-16">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-white px-3.5 py-1.5 text-xs font-semibold text-[var(--primary)]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>C-Scheme · Vaishali Nagar · Mansarovar, Jaipur</span>
              </div>

              <h1 className="mt-5 text-3xl font-bold leading-[1.15] text-[var(--heading)] sm:text-5xl">
                Calm, thoughtful dental care for every stage of life.
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--body)] sm:text-lg">
                Whether you are coming in for a routine check-up, a child&apos;s
                first visit, or clear aligners, our three Jaipur centres focus on
                gentle explanations, strict hygiene, and unhurried appointments.
              </p>

              <div className="mt-7 flex flex-wrap gap-3.5">
                <Button href="/appointment" size="lg">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Book Appointment</span>
                </Button>
                <Button href={`tel:${siteConfig.mainPhone}`} variant="outline" size="lg">
                  <Phone className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                  <span>Call Now</span>
                </Button>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[var(--muted)] sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                  No online payment required
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                  Written plan before treatment
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-mint)] shadow-[0_20px_50px_rgba(15,118,110,0.10)]">
                <ClinicImage
                  src="/images/locations/c-scheme.jpg"
                  alt="Warm, calm dental consultation at Aanya Dental Care in Jaipur"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Quick Appointment Strip */}
          <div className="mt-10 lg:mt-12">
            <QuickAppointmentStrip />
          </div>
        </Container>
      </section>

      {/* Key Stats */}
      <section className="border-y border-[var(--border)] bg-white py-10">
        <Container>
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {siteConfig.stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-heading text-3xl font-bold text-[var(--primary)] sm:text-4xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--heading)]">
                  {stat.label}
                </p>
                <p className="text-[11px] text-[var(--muted)]">({stat.note})</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Treatments Preview */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Treatments"
              title="Comprehensive care under one roof"
              description="Clear, conservative dental treatments explained step by step so you always know what to expect."
            />
            <Button href="/treatments" variant="outline" className="self-start sm:self-auto">
              <span>View all 12 treatments</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {treatments.slice(0, 6).map((treatment, idx) => (
              <Reveal key={treatment.slug} delay={idx * 0.05}>
                <Card hoverLift className="flex h-full flex-col overflow-hidden">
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
                    <span className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
                      {treatment.category}
                    </span>
                    <h3 className="mt-1.5 text-lg font-semibold text-[var(--heading)]">
                      {treatment.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm text-[var(--body)]">
                      {treatment.summary}
                    </p>
                    <Link
                      href={`/treatments/${treatment.slug}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)] hover:underline"
                    >
                      <span>What to expect</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Why Choose Us */}
      <section className="bg-[var(--bg-mint)]/60 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Built around comfort, clarity, and hygiene"
            description="Many patients feel nervous before a dental visit. Every detail of our clinics is designed to make care predictable and calm."
            align="center"
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.04}>
                  <Card className="h-full p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-mint)] text-[var(--primary)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-[var(--heading)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--body)]">
                      {item.description}
                    </p>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Doctors Preview */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Our Team"
              title="Meet our specialist dentists"
              description="Fictional demo team profiles covering general & cosmetic care, orthodontics, and paediatric dentistry."
            />
            <Button href="/doctors" variant="outline" className="self-start sm:self-auto">
              <span>Full doctor profiles</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {doctors.map((doctor, idx) => (
              <Reveal key={doctor.slug} delay={idx * 0.06}>
                <Card hoverLift className="flex h-full flex-col overflow-hidden">
                  <div className="relative aspect-[4/3] w-full bg-[var(--bg-mint)]">
                    <ClinicImage
                      src={doctor.image.src}
                      alt={doctor.image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-semibold text-[var(--heading)]">
                      {doctor.name}
                    </h3>
                    <p className="text-sm font-medium text-[var(--primary)]">
                      {doctor.role}
                    </p>
                    <p className="mt-1 text-xs text-[var(--muted)]">
                      {doctor.qualification} · {doctor.experienceYears} yrs exp.
                    </p>
                    <p className="mt-3 flex-1 text-sm text-[var(--body)]">
                      {doctor.shortBio}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {doctor.opdSchedule.map((slot) => {
                        const loc = getLocationById(slot.locationId);
                        return (
                          <span
                            key={slot.locationId}
                            className="rounded-full bg-[var(--bg-mint)] px-2.5 py-1 text-xs font-medium text-[var(--primary)]"
                          >
                            {loc?.shortName}
                          </span>
                        );
                      })}
                    </div>
                    <div className="mt-5 flex gap-2.5">
                      <Button
                        href={`/appointment?doctor=${doctor.slug}&location=${doctor.opdSchedule[0]?.locationId ?? "c-scheme"}`}
                        size="sm"
                        className="flex-1"
                      >
                        Book with {doctor.name.split(" ").slice(0, 2).join(" ")}
                      </Button>
                      <Button href={`/doctors/${doctor.slug}`} variant="outline" size="sm">
                        Profile
                      </Button>
                    </div>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Locations with Timings */}
      <section className="bg-[var(--bg-mint)]/50 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Jaipur Locations"
            title="Three neighbourhood centres across Jaipur"
            description="Choose the clinic closest to your home or workplace. Placeholder addresses and timings shown for demonstration."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {locations.map((loc, idx) => (
              <Reveal key={loc.id} delay={idx * 0.05}>
                <Card hoverLift className="flex h-full flex-col p-6">
                  <h3 className="text-xl font-semibold text-[var(--heading)]">
                    {loc.name}
                  </h3>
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
                    <Button href={`/locations/${loc.slug}`} variant="secondary" size="sm">
                      Centre Details
                    </Button>
                    <Button href={`/appointment?location=${loc.id}`} size="sm">
                      Book Here
                    </Button>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Patient Reviews (Demo Placeholders) */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Patient Experiences"
            title="Illustrative patient feedback (Demo Placeholders)"
            description="These sample quotes demonstrate layout and tone. Replace with verified patient feedback with consent before going live."
            align="center"
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, idx) => (
              <Reveal key={t.id} delay={idx * 0.05}>
                <Card className="flex h-full flex-col p-6">
                  <Quote className="h-6 w-6 text-[var(--primary-soft)]" aria-hidden="true" />
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--body)]">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-4 border-t border-[var(--border)] pt-3">
                    <p className="text-sm font-semibold text-[var(--heading)]">
                      {t.patientName}
                    </p>
                    <p className="text-xs text-[var(--muted)]">
                      {t.treatment} · {t.locality}
                    </p>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* First-Visit Steps */}
      <section className="bg-[var(--bg-mint)]/60 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Your First Visit"
            title="What to expect in three simple steps"
            align="center"
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {firstVisitSteps.map((s) => (
              <Card key={s.step} className="p-6">
                <span className="font-heading text-2xl font-bold text-[var(--primary)]">
                  {s.step}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-[var(--heading)]">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--body)]">{s.description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ Preview */}
      <section className="py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Common Questions"
            title="Helpful answers before you visit"
            align="center"
          />
          <div className="mt-10">
            <Accordion items={faqPreview} />
          </div>
          <div className="mt-6 text-center">
            <Button href="/patient-info" variant="outline">
              <span>View all patient FAQs &amp; visit guide</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </Container>
      </section>

      {/* Final CTA */}
      <section className="pb-16 sm:pb-20">
        <Container>
          <div className="rounded-3xl bg-gradient-to-r from-[var(--primary)] to-[#115e59] p-8 text-white shadow-lg sm:p-12">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  Ready to schedule a calm, unhurried visit?
                </h2>
                <p className="mt-2 text-sm text-emerald-50 sm:text-base">
                  Request an appointment at C-Scheme, Vaishali Nagar, or Mansarovar.
                  Our reception team will confirm your time by call or WhatsApp.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button
                  href="/appointment"
                  size="lg"
                  variant="inverted"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Book Appointment</span>
                </Button>
                <Button
                  href={`tel:${siteConfig.mainPhone}`}
                  size="lg"
                  variant="outlineLight"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Helpline</span>
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
