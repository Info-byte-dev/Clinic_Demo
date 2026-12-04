import type { FaqItem } from "@/lib/types";

export const faqs: FaqItem[] = [
  {
    id: "faq-1",
    category: "Appointments",
    question: "How does the appointment request process work?",
    answer:
      "When you submit the online form, it sends a request to your chosen Jaipur centre. Our front desk reviews the doctor's OPD availability and confirms your slot by phone call or WhatsApp.",
  },
  {
    id: "faq-2",
    category: "First Visit",
    question: "What happens during a first dental consultation?",
    answer:
      "Your dentist will listen to your concerns, review any medical history, perform a gentle oral examination, and take digital X-rays only if clinically needed. You will receive a clear explanation of findings and an itemised plan before any treatment begins.",
  },
  {
    id: "faq-3",
    category: "Fees & Hygiene",
    question: "Do I need to pay online when requesting an appointment?",
    answer:
      "No. We do not collect online payments on this website. Consultation and treatment fees are discussed transparently at the clinic and paid in person via UPI, card, or cash.",
  },
  {
    id: "faq-4",
    category: "Fees & Hygiene",
    question: "How are instruments sterilised between patients?",
    answer:
      "All reusable instruments go through ultrasonic cleaning, individual pouch sealing, and Class-B autoclave steam sterilisation cycles, alongside single-use disposables where appropriate.",
  },
  {
    id: "faq-5",
    category: "Treatments",
    question: "Can I visit any of the three Jaipur locations for follow-ups?",
    answer:
      "Yes. Your digital clinical notes and X-rays are accessible across our C-Scheme, Vaishali Nagar, and Mansarovar centres so you can book follow-ups at whichever location is most convenient.",
  },
  {
    id: "faq-6",
    category: "First Visit",
    question: "What should I bring to my appointment?",
    answer:
      "Please bring a photo ID, a list of any current medications or allergies, and any previous dental X-rays or prescriptions from the last 12 months if you have them.",
  },
];
