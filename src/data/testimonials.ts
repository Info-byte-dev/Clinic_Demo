import type { TestimonialItem } from "@/lib/types";

/**
 * NOTE: All testimonials below are fictional demo placeholders created for
 * portfolio presentation. Replace with verified patient feedback (with consent)
 * before launching for a real dental practice.
 */
export const testimonials: TestimonialItem[] = [
  {
    id: "demo-1",
    patientName: "Priya M. (Demo Placeholder)",
    locality: "C-Scheme, Jaipur",
    treatment: "General Check-up & Cleaning",
    locationId: "c-scheme",
    quote:
      "I had avoided a dental visit for three years because of sensitivity. The team explained each step calmly before starting and never made me feel rushed.",
    isDemoPlaceholder: true,
  },
  {
    id: "demo-2",
    patientName: "Siddharth V. (Demo Placeholder)",
    locality: "Vaishali Nagar, Jaipur",
    treatment: "Clear Aligners",
    locationId: "vaishali-nagar",
    quote:
      "Having evening appointments after work and a clear written treatment plan made the entire aligner process straightforward to follow.",
    isDemoPlaceholder: true,
  },
  {
    id: "demo-3",
    patientName: "Neha & Aarav K. (Demo Placeholder)",
    locality: "Mansarovar, Jaipur",
    treatment: "Paediatric Dentistry",
    locationId: "mansarovar",
    quote:
      "My six-year-old was nervous on the way in, but the paediatric room and gentle introduction turned it into a calm, positive first visit.",
    isDemoPlaceholder: true,
  },
];
