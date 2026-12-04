import { z } from "zod";

export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

export const appointmentSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name is too long."),
  phone: z
    .string()
    .trim()
    .transform(normalizeIndianPhone)
    .refine((val) => /^[6-9]\d{9}$/.test(val), {
      message: "Please enter a valid 10-digit Indian mobile number.",
    }),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  locationId: z.string().min(1, "Please select a clinic location."),
  treatment: z.string().min(1, "Please select a treatment or concern."),
  doctorSlug: z.string().min(1, "Please select a doctor or No preference."),
  patientType: z.enum(["new", "existing"]),
  preferredDate: z
    .string()
    .min(1, "Please choose a preferred date."),
  preferredSlot: z.enum(["Morning", "Afternoon", "Evening"]),
  message: z.string().trim().max(600, "Message must be under 600 characters.").optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: "Please confirm your consent so we can contact you.",
  }),
  /** Honeypot field: must remain empty */
  website: z.string().max(0).optional(),
});

export type AppointmentFormValues = z.infer<typeof appointmentSchema>;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "Name is too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .transform(normalizeIndianPhone)
    .refine((val) => /^[6-9]\d{9}$/.test(val), {
      message: "Please enter a valid 10-digit Indian mobile number.",
    }),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a short subject.")
    .max(140, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(10, "Please write a brief message (at least 10 characters).")
    .max(1200, "Message is too long."),
  /** Honeypot field */
  website: z.string().max(0).optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
