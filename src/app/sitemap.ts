import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { treatments } from "@/data/treatments";
import { doctors } from "@/data/doctors";
import { locations } from "@/data/locations";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/treatments",
    "/doctors",
    "/locations",
    "/patient-info",
    "/appointment",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/medical-disclaimer",
  ].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const treatmentRoutes = treatments.map((t) => ({
    url: `${siteConfig.url}/treatments/${t.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const doctorRoutes = doctors.map((d) => ({
    url: `${siteConfig.url}/doctors/${d.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const locationRoutes = locations.map((l) => ({
    url: `${siteConfig.url}/locations/${l.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    ...staticRoutes,
    ...treatmentRoutes,
    ...doctorRoutes,
    ...locationRoutes,
  ];
}
