import type { GalleryItem } from "@/lib/types";

export const galleryItems: GalleryItem[] = [
  {
    id: "gal-reception",
    title: "Calm Reception Lounge",
    caption: "Warm, uncluttered waiting spaces designed to help patients settle in comfortably.",
    locationId: "c-scheme",
    image: {
      src: "/images/gallery/reception-lounge.jpg",
      alt: "Calm dental clinic reception and waiting lounge",
    },
  },
  {
    id: "gal-operatory",
    title: "Modern Treatment Suite",
    caption: "Ergonomic dental chairs with digital screens to review X-rays together.",
    locationId: "c-scheme",
    image: {
      src: "/images/gallery/treatment-suite.jpg",
      alt: "Clean modern dental treatment suite",
    },
  },
  {
    id: "gal-sterilisation",
    title: "Sterilisation & Hygiene Bay",
    caption: "Dedicated instrument processing zone following strict autoclave protocols.",
    locationId: "vaishali-nagar",
    image: {
      src: "/images/gallery/sterilisation-room.jpg",
      alt: "Dental sterilisation tray and clean instrument setup",
    },
  },
  {
    id: "gal-xray",
    title: "Digital Diagnostics",
    caption: "Low-radiation digital imaging and intraoral scanning for clear treatment planning.",
    locationId: "mansarovar",
    image: {
      src: "/images/gallery/digital-xray.jpg",
      alt: "Dentist reviewing digital dental scan on monitor",
    },
  },
  {
    id: "gal-paediatric",
    title: "Child-Friendly Corner",
    caption: "Gentle introductions for children visiting the dentist for the first time.",
    locationId: "mansarovar",
    image: {
      src: "/images/gallery/paediatric-room.jpg",
      alt: "Friendly dental visit with a child and dentist",
    },
  },
  {
    id: "gal-aligner",
    title: "Orthodontic Studio",
    caption: "Digital arch scans and clear aligner consultations in Vaishali Nagar.",
    locationId: "vaishali-nagar",
    image: {
      src: "/images/gallery/aligner-studio.jpg",
      alt: "Orthodontic consultation and clear aligner planning",
    },
  },
];
