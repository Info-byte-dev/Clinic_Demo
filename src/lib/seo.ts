import { siteConfig } from "@/config/site";
import { locations } from "@/data/locations";
import { doctors } from "@/data/doctors";
import type { FaqItem, LocationItem, DoctorItem } from "@/lib/types";

export function buildClinicJsonLd(location?: LocationItem) {
  const targetLocations = location ? [location] : locations;

  return targetLocations.map((loc) => ({
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: `${siteConfig.name} – ${loc.name}`,
    url: `${siteConfig.url}/locations/${loc.slug}`,
    telephone: loc.phone,
    email: loc.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${loc.addressLine1}, ${loc.addressLine2}`,
      addressLocality: "Jaipur",
      addressRegion: "RJ",
      postalCode: loc.pincode,
      addressCountry: "IN",
    },
    openingHours: loc.hoursSummary,
  }));
}

export function buildPhysicianJsonLd(doctor: DoctorItem) {
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: doctor.name,
    medicalSpecialty: doctor.speciality,
    description: doctor.shortBio,
    url: `${siteConfig.url}/doctors/${doctor.slug}`,
    worksFor: {
      "@type": "Dentist",
      name: siteConfig.name,
    },
  };
}

export function buildAllPhysiciansJsonLd() {
  return doctors.map(buildPhysicianJsonLd);
}

export function buildFaqJsonLd(items: Pick<FaqItem, "question" | "answer">[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
