import { NextResponse } from "next/server";
import { appointmentSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";
import { sendClinicEmail } from "@/lib/mailer";
import { getLocationById } from "@/data/locations";
import { getDoctorBySlug } from "@/data/doctors";
import { siteConfig } from "@/config/site";

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "local-client";
    const limit = checkRateLimit(`appt:${ip}`, 10, 10 * 60 * 1000);
    if (!limit.allowed) {
      return NextResponse.json(
        {
          error: `Too many requests. Please wait ${limit.retryAfterSeconds} seconds or contact us on WhatsApp.`,
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = appointmentSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please check the highlighted form fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    if (data.website && data.website.length > 0) {
      return NextResponse.json({ ok: true, referenceId: "ADC-IGNORED" });
    }

    const location = getLocationById(data.locationId);
    if (!location) {
      return NextResponse.json(
        { error: "Selected clinic location was not found." },
        { status: 400 }
      );
    }

    const doctor =
      data.doctorSlug === "no-preference"
        ? null
        : getDoctorBySlug(data.doctorSlug);

    const referenceId = `ADC-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const clinicRecipient =
      process.env.DEFAULT_NOTIFY_EMAIL || location.email || siteConfig.mainEmail;

    const clinicEmailText = [
      `New Appointment Request (${referenceId})`,
      `----------------------------------------`,
      `Patient Name: ${data.fullName}`,
      `Mobile: +91 ${data.phone}`,
      `Email: ${data.email || "Not provided"}`,
      `Patient Status: ${data.patientType === "new" ? "New Patient" : "Existing Patient"}`,
      `Preferred Centre: ${location.name}`,
      `Treatment / Concern: ${data.treatment}`,
      `Preferred Doctor: ${doctor ? doctor.name : "No preference"}`,
      `Preferred Date: ${data.preferredDate}`,
      `Preferred Time Slot: ${data.preferredSlot}`,
      `Notes: ${data.message || "None"}`,
      ``,
      `Please call or WhatsApp the patient to confirm the appointment slot.`,
    ].join("\n");

    const clinicResult = await sendClinicEmail({
      to: clinicRecipient,
      subject: `[${location.shortName}] Appointment Request ${referenceId} – ${data.fullName}`,
      text: clinicEmailText,
      replyTo: data.email || undefined,
    });

    if (data.email) {
      const patientEmailText = [
        `Dear ${data.fullName},`,
        ``,
        `Thank you for submitting an appointment REQUEST with ${siteConfig.name} (${location.name}).`,
        ``,
        `Reference ID: ${referenceId}`,
        `Requested Centre: ${location.name} (${location.addressLine1}, ${location.addressLine2})`,
        `Treatment / Concern: ${data.treatment}`,
        `Preferred Doctor: ${doctor ? doctor.name : "No preference"}`,
        `Preferred Date & Slot: ${data.preferredDate} (${data.preferredSlot})`,
        ``,
        `IMPORTANT: This is an appointment request, not a confirmed slot. Our front desk will call or WhatsApp you shortly to confirm your exact time.`,
        ``,
        `Need to reach us sooner? Call ${location.phoneDisplay} or reply to this email.`,
        ``,
        `Warm regards,`,
        `${siteConfig.name} Team`,
        `${siteConfig.medicalDisclaimer}`,
      ].join("\n");

      await sendClinicEmail({
        to: data.email,
        subject: `Appointment Request Received (${referenceId}) – ${siteConfig.name}`,
        text: patientEmailText,
      });
    }

    return NextResponse.json({
      ok: true,
      referenceId,
      mode: clinicResult.mode,
    });
  } catch (error) {
    console.error("Appointment API error:", error);
    return NextResponse.json(
      { error: "Unable to process your request right now. Please call or WhatsApp us." },
      { status: 500 }
    );
  }
}
