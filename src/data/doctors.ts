import type { DoctorItem } from "@/lib/types";

export const doctors: DoctorItem[] = [
  {
    slug: "dr-meera-kulkarni",
    name: "Dr. Meera Kulkarni",
    role: "Lead General & Cosmetic Dentist",
    qualification: "BDS, MDS (Conservative Dentistry & Endodontics)",
    speciality: "Restorative, Root Canal & Cosmetic Dentistry",
    experienceYears: 11,
    registrationNumber: "[PLACEHOLDER: RJ-DEN-4821]",
    shortBio:
      "Focuses on gentle restorative care, microscopic root canal procedures, and natural-looking tooth-coloured restorations with clear patient explanations.",
    fullBio:
      "Dr. Meera Kulkarni completed her postgraduate training in Conservative Dentistry and Endodontics and has spent over a decade helping anxious adults feel at ease in the dental chair. She believes every visit should begin with listening carefully to your concerns, showing you digital X-rays or intraoral photos, and walking through all suitable options without rush.",
    languages: ["English", "Hindi"],
    focusAreas: [
      "Preventive check-ups and conservative restorations",
      "Single-sitting and multi-visit root canal therapy",
      "Tooth-coloured fillings, inlays, and ceramic crowns",
      "Conservative smile enhancement and whitening",
    ],
    opdSchedule: [
      {
        locationId: "c-scheme",
        days: "Mon, Wed, Fri, Sat",
        timings: "10:00 AM – 2:00 PM & 4:00 PM – 7:00 PM",
      },
      {
        locationId: "vaishali-nagar",
        days: "Tue, Thu",
        timings: "10:30 AM – 2:30 PM & 4:30 PM – 7:30 PM",
      },
    ],
    image: {
      src: "/images/doctors/dr-meera-kulkarni.jpg",
      alt: "Portrait of Dr. Meera Kulkarni, General and Cosmetic Dentist (Fictional Demo Profile)",
    },
  },
  {
    slug: "dr-rohan-sharma",
    name: "Dr. Rohan Sharma",
    role: "Consultant Orthodontist",
    qualification: "BDS, MDS (Orthodontics & Dentofacial Orthopaedics)",
    speciality: "Braces, Clear Aligners & Bite Alignment",
    experienceYears: 9,
    registrationNumber: "[PLACEHOLDER: RJ-DEN-5194]",
    shortBio:
      "Specialises in ceramic braces, clear aligners, and functional bite correction for teenagers and working adults across Jaipur.",
    fullBio:
      "Dr. Rohan Sharma brings a structured, digital-first approach to orthodontics. Using 3D intraoral scans instead of messy putty impressions wherever possible, he plans aligner and brace treatments with clear timelines and realistic expectations so patients understand every milestone.",
    languages: ["English", "Hindi"],
    focusAreas: [
      "Clear aligners for adults and teens",
      "Self-ligating metal and tooth-coloured ceramic braces",
      "Early jaw growth guidance for children",
      "Post-orthodontic retention planning",
    ],
    opdSchedule: [
      {
        locationId: "vaishali-nagar",
        days: "Mon, Wed, Fri",
        timings: "11:00 AM – 2:30 PM & 4:30 PM – 8:00 PM",
      },
      {
        locationId: "mansarovar",
        days: "Tue, Thu, Sat",
        timings: "10:30 AM – 2:00 PM & 4:00 PM – 7:00 PM",
      },
    ],
    image: {
      src: "/images/doctors/dr-rohan-sharma.jpg",
      alt: "Portrait of Dr. Rohan Sharma, Orthodontist (Fictional Demo Profile)",
    },
  },
  {
    slug: "dr-ananya-rathore",
    name: "Dr. Ananya Rathore",
    role: "Paediatric & Family Dentist",
    qualification: "BDS, MDS (Paediatric & Preventive Dentistry)",
    speciality: "Children's Dentistry & Preventive Care",
    experienceYears: 8,
    registrationNumber: "[PLACEHOLDER: RJ-DEN-5630]",
    shortBio:
      "Dedicated to calm, fear-free first dental visits for infants, children, and adolescents, along with preventive family care.",
    fullBio:
      "Dr. Ananya Rathore works closely with parents and young patients using tell-show-do communication techniques so children build lifelong comfort with dental check-ups. She focuses on early cavity prevention, fluoride guidance, space maintainers, and gentle care for growing smiles.",
    languages: ["English", "Hindi"],
    focusAreas: [
      "Child-friendly first dental visits and habit counselling",
      "Pit and fissure sealants and topical fluoride",
      "Paediatric fillings and milk-tooth care",
      "Sports mouthguards and dental trauma follow-up",
    ],
    opdSchedule: [
      {
        locationId: "mansarovar",
        days: "Mon, Wed, Fri, Sat",
        timings: "10:00 AM – 1:30 PM & 4:00 PM – 7:00 PM",
      },
      {
        locationId: "c-scheme",
        days: "Tue, Thu",
        timings: "10:30 AM – 2:00 PM & 4:30 PM – 7:00 PM",
      },
    ],
    image: {
      src: "/images/doctors/dr-ananya-rathore.jpg",
      alt: "Portrait of Dr. Ananya Rathore, Paediatric Dentist (Fictional Demo Profile)",
    },
  },
];

export function getDoctorBySlug(slug: string): DoctorItem | undefined {
  return doctors.find((doc) => doc.slug === slug);
}

export function getDoctorsByLocation(locationId: string): DoctorItem[] {
  return doctors.filter((doc) =>
    doc.opdSchedule.some((slot) => slot.locationId === locationId)
  );
}
