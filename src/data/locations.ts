import type { LocationItem } from "@/lib/types";

export const locations: LocationItem[] = [
  {
    id: "c-scheme",
    slug: "c-scheme",
    name: "C-Scheme Centre",
    shortName: "C-Scheme",
    addressLine1: "Suite 204, Emerald Arcade, Ashok Marg [Placeholder]",
    addressLine2: "Near Ahinsa Circle, C-Scheme",
    city: "Jaipur, Rajasthan",
    pincode: "302001",
    landmark: "2 minutes from Ahinsa Circle, opposite Central Park Gate 2",
    phone: "+911410000101",
    phoneDisplay: "+91 141 000 0101",
    whatsapp: "919829000101",
    email: "cscheme@aanyadental-demo.example",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Ahinsa+Circle+C-Scheme+Jaipur+Rajasthan&output=embed",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Ahinsa+Circle+C-Scheme+Jaipur+Rajasthan",
    parkingInfo:
      "Dedicated basement visitor parking and street-level four-wheeler bays along Ashok Marg.",
    hoursSummary: "Mon–Sat: 9:30 AM – 7:30 PM | Sun: 10:00 AM – 1:30 PM",
    schedule: [
      {
        days: "Monday – Saturday",
        hours: "9:30 AM – 7:30 PM",
        dayIndices: [1, 2, 3, 4, 5, 6],
        openTime: "09:30",
        closeTime: "19:30",
      },
      {
        days: "Sunday",
        hours: "10:00 AM – 1:30 PM (By prior appointment)",
        dayIndices: [0],
        openTime: "10:00",
        closeTime: "13:30",
      },
    ],
    features: [
      "3 quiet, sound-insulated treatment suites",
      "Digital low-dose RVG X-ray & intraoral scanner",
      "Dedicated Class-B autoclave sterilisation room",
      "Wheelchair-accessible lift & ground reception",
    ],
    image: {
      src: "/images/locations/c-scheme.jpg",
      alt: "Calm reception lounge at Aanya Dental Care C-Scheme Jaipur",
    },
    galleryImages: [
      {
        src: "/images/gallery/reception-lounge.jpg",
        alt: "Bright waiting area with seating at C-Scheme clinic",
      },
      {
        src: "/images/gallery/treatment-suite.jpg",
        alt: "Modern dental treatment chair and operatory",
      },
    ],
  },
  {
    id: "vaishali-nagar",
    slug: "vaishali-nagar",
    name: "Vaishali Nagar Centre",
    shortName: "Vaishali Nagar",
    addressLine1: "First Floor, Amrapali Plaza, Amrapali Marg [Placeholder]",
    addressLine2: "Near Nursery Circle, Vaishali Nagar",
    city: "Jaipur, Rajasthan",
    pincode: "302021",
    landmark: "200 metres from Nursery Circle towards Queen's Road",
    phone: "+911410000102",
    phoneDisplay: "+91 141 000 0102",
    whatsapp: "919829000102",
    email: "vaishali@aanyadental-demo.example",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Nursery+Circle+Vaishali+Nagar+Jaipur+Rajasthan&output=embed",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Nursery+Circle+Vaishali+Nagar+Jaipur+Rajasthan",
    parkingInfo:
      "Free surface parking in front of Amrapali Plaza and shaded two-wheeler bays.",
    hoursSummary: "Mon–Sat: 10:00 AM – 8:00 PM | Sun: Closed",
    schedule: [
      {
        days: "Monday – Saturday",
        hours: "10:00 AM – 8:00 PM",
        dayIndices: [1, 2, 3, 4, 5, 6],
        openTime: "10:00",
        closeTime: "20:00",
      },
      {
        days: "Sunday",
        hours: "Closed",
        isClosed: true,
        dayIndices: [0],
      },
    ],
    features: [
      "Orthodontic & clear aligner consultation studio",
      "Digital 3D smile & arch scanning",
      "Evening hours until 8:00 PM for working professionals",
      "Separate sterilisation and instrument packaging zone",
    ],
    image: {
      src: "/images/locations/vaishali-nagar.jpg",
      alt: "Aanya Dental Care Vaishali Nagar clinic interior",
    },
    galleryImages: [
      {
        src: "/images/gallery/aligner-studio.jpg",
        alt: "Orthodontic consultation desk at Vaishali Nagar",
      },
      {
        src: "/images/gallery/sterilisation-room.jpg",
        alt: "Dental instrument sterilisation and hygiene bay",
      },
    ],
  },
  {
    id: "mansarovar",
    slug: "mansarovar",
    name: "Mansarovar Centre",
    shortName: "Mansarovar",
    addressLine1: "Ground Floor, 42 Madhyam Marg [Placeholder]",
    addressLine2: "Near Vijay Path Crossing, Mansarovar",
    city: "Jaipur, Rajasthan",
    pincode: "302020",
    landmark: "Close to Mansarovar Metro Station & Vijay Path",
    phone: "+911410000103",
    phoneDisplay: "+91 141 000 0103",
    whatsapp: "919829000103",
    email: "mansarovar@aanyadental-demo.example",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Madhyam+Marg+Mansarovar+Jaipur+Rajasthan&output=embed",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Madhyam+Marg+Mansarovar+Jaipur+Rajasthan",
    parkingInfo:
      "Easy ground-floor access with kerbside drop-off and nearby public parking.",
    hoursSummary: "Mon–Sat: 9:30 AM – 7:30 PM | Sun: Closed",
    schedule: [
      {
        days: "Monday – Saturday",
        hours: "9:30 AM – 7:30 PM",
        dayIndices: [1, 2, 3, 4, 5, 6],
        openTime: "09:30",
        closeTime: "19:30",
      },
      {
        days: "Sunday",
        hours: "Closed",
        isClosed: true,
        dayIndices: [0],
      },
    ],
    features: [
      "Child-friendly paediatric dental room",
      "Ground-floor entry ideal for seniors and strollers",
      "Digital X-ray and gentle ultrasonic scaling",
      "Calm waiting area with reading corner",
    ],
    image: {
      src: "/images/locations/mansarovar.jpg",
      alt: "Aanya Dental Care Mansarovar family clinic",
    },
    galleryImages: [
      {
        src: "/images/gallery/paediatric-room.jpg",
        alt: "Child-friendly dental care corner at Mansarovar",
      },
      {
        src: "/images/gallery/digital-xray.jpg",
        alt: "Digital dental imaging and consultation screen",
      },
    ],
  },
];

export function getLocationById(id: string): LocationItem | undefined {
  return locations.find((loc) => loc.id === id);
}

export function getLocationBySlug(slug: string): LocationItem | undefined {
  return locations.find((loc) => loc.slug === slug);
}
