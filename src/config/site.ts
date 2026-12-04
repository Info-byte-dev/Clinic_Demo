export const siteConfig = {
  /** [PLACEHOLDER] Replace with the clinic's registered brand name */
  name: "Aanya Dental Care",
  /** [PLACEHOLDER] Replace with your clinic tagline */
  tagline: "Calm, thoughtful dental care across Jaipur.",
  /** [PLACEHOLDER] Short logo mark text */
  logoMark: "AD",
  /** [PLACEHOLDER] Base URL for metadata, sitemap, and canonical tags */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://aanya-dental-demo.vercel.app",
  /** [PLACEHOLDER] Main helpline & emergency contact */
  mainPhone: "+911410000101",
  mainPhoneDisplay: "+91 141 000 0101 [Placeholder]",
  emergencyPhone: "+919829000109",
  emergencyPhoneDisplay: "+91 98290 00109 [Placeholder]",
  mainEmail: "care@aanyadental-demo.example",
  defaultLocationId: "c-scheme",
  /** [PLACEHOLDER] Clinic registration details */
  registrationPlaceholder: "Jaipur Clinical Establishment Reg. No: [PLACEHOLDER-RJ-JPR-2026-0042]",
  demoBannerText: "Demo website for portfolio purposes. Clinic names, doctor profiles, and contact details are placeholders.",
  defaultWhatsappMessage:
    "Hello Aanya Dental Care, I would like to request a dental appointment.",
  /** [PLACEHOLDER] Social profile URLs */
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Treatments", href: "/treatments" },
    { label: "Doctors", href: "/doctors" },
    { label: "Locations", href: "/locations" },
    { label: "Patient Info", href: "/patient-info" },
    { label: "Contact", href: "/contact" },
  ],
  stats: [
    { label: "Years of Combined Care", value: 12, suffix: "+", note: "Placeholder" },
    { label: "Patients Seen", value: 15000, suffix: "+", note: "Placeholder" },
    { label: "Specialist Dentists", value: 3, suffix: "", note: "Fictional Team" },
    { label: "Jaipur Centres", value: 3, suffix: "", note: "C-Scheme, Vaishali, Mansarovar" },
  ],
  medicalDisclaimer:
    "Information on this website is intended for general patient education only and is not a substitute for an in-person clinical examination or professional dental advice. Treatment suitability, duration, and fees are confirmed only after clinical evaluation by a qualified dentist.",
  footerClinicalNote:
    "All treatments are provided only after an in-person clinical examination. Consultation and treatment fees are payable at the clinic.",
  photoCreditsNote:
    "Clinic and dental care photography sourced via Pexels/Unsplash stock libraries for demonstration.",
} as const;
