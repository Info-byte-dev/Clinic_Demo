export interface ImageAsset {
  src: string;
  alt: string;
  credit?: string;
  sourceUrl?: string;
}

export interface OpeningHour {
  days: string;
  hours: string;
  isClosed?: boolean;
  /** 0 = Sunday .. 6 = Saturday */
  dayIndices: number[];
  /** 24h format HH:MM */
  openTime?: string;
  closeTime?: string;
}

export interface LocationItem {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  pincode: string;
  landmark: string;
  phone: string;
  phoneDisplay: string;
  whatsapp: string;
  email: string;
  mapEmbedUrl: string;
  directionsUrl: string;
  parkingInfo: string;
  hoursSummary: string;
  schedule: OpeningHour[];
  features: string[];
  image: ImageAsset;
  galleryImages: ImageAsset[];
}

export interface TreatmentFaq {
  question: string;
  answer: string;
}

export interface TreatmentItem {
  slug: string;
  name: string;
  shortName: string;
  category: "Preventive" | "Restorative" | "Cosmetic" | "Orthodontics" | "Paediatric" | "Surgical";
  summary: string;
  description: string;
  whoIsItFor: string[];
  steps: string[];
  duration: string;
  visits: string;
  aftercare: string[];
  faqs: TreatmentFaq[];
  availableLocationIds: string[];
  image: ImageAsset;
}

export interface DoctorOpdSlot {
  locationId: string;
  days: string;
  timings: string;
}

export interface DoctorItem {
  slug: string;
  name: string;
  role: string;
  qualification: string;
  speciality: string;
  experienceYears: number;
  registrationNumber: string;
  shortBio: string;
  fullBio: string;
  languages: string[];
  focusAreas: string[];
  opdSchedule: DoctorOpdSlot[];
  image: ImageAsset;
}

export interface TestimonialItem {
  id: string;
  patientName: string;
  locality: string;
  treatment: string;
  locationId: string;
  quote: string;
  isDemoPlaceholder: true;
}

export interface FaqItem {
  id: string;
  category: "Appointments" | "First Visit" | "Treatments" | "Fees & Hygiene";
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  locationId: string;
  image: ImageAsset;
}
