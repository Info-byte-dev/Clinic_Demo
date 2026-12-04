"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import { appointmentSchema, type AppointmentFormValues } from "@/lib/validation";
import { locations, getLocationById } from "@/data/locations";
import { treatments } from "@/data/treatments";
import { getDoctorsByLocation, getDoctorBySlug } from "@/data/doctors";
import { buildWhatsappUrl } from "@/lib/clinic-utils";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { FieldWrapper, inputBaseClass } from "./FormFields";

interface AppointmentFormProps {
  defaultLocationId?: string;
  defaultDoctorSlug?: string;
  defaultTreatment?: string;
  defaultName?: string;
  defaultPhone?: string;
  defaultDate?: string;
  lockLocation?: boolean;
}

export function AppointmentForm({
  defaultLocationId,
  defaultDoctorSlug,
  defaultTreatment,
  defaultName = "",
  defaultPhone = "",
  defaultDate = "",
  lockLocation = false,
}: AppointmentFormProps) {
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<{
    referenceId: string;
    values: AppointmentFormValues;
  } | null>(null);

  const initialLocation =
    getLocationById(defaultLocationId || "")?.id ?? siteConfig.defaultLocationId;

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      fullName: defaultName,
      phone: defaultPhone,
      email: "",
      locationId: initialLocation,
      treatment: defaultTreatment || "Not sure / General check-up",
      doctorSlug: defaultDoctorSlug || "no-preference",
      patientType: "new",
      preferredDate: defaultDate,
      preferredSlot: "Morning",
      message: "",
      consent: false,
      website: "",
    },
  });

  const watchedLocationId = watch("locationId");
  const watchedDoctorSlug = watch("doctorSlug");

  const availableDoctors = useMemo(
    () => getDoctorsByLocation(watchedLocationId),
    [watchedLocationId]
  );

  useEffect(() => {
    if (
      watchedDoctorSlug !== "no-preference" &&
      !availableDoctors.some((d) => d.slug === watchedDoctorSlug)
    ) {
      setValue("doctorSlug", "no-preference");
    }
  }, [availableDoctors, watchedDoctorSlug, setValue]);

  const currentLocation = getLocationById(watchedLocationId) ?? locations[0];
  const minDate = new Date().toISOString().split("T")[0];

  const onSubmit = async (values: AppointmentFormValues) => {
    setServerError(null);
    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = await response.json();
      if (!response.ok) {
        setServerError(
          payload.error || "Unable to submit your request. Please try again."
        );
        return;
      }

      setSubmittedData({
        referenceId: payload.referenceId || "ADC-REQUEST",
        values,
      });
    } catch {
      setServerError(
        "Network error while sending your request. Please call or WhatsApp the clinic directly."
      );
    }
  };

  if (submittedData) {
    const loc = getLocationById(submittedData.values.locationId) ?? locations[0];
    const doc =
      submittedData.values.doctorSlug === "no-preference"
        ? null
        : getDoctorBySlug(submittedData.values.doctorSlug);

    const whatsappSummary = [
      `Hello ${siteConfig.name} (${loc.shortName}),`,
      `I have submitted an appointment request (Ref: ${submittedData.referenceId}).`,
      `Name: ${submittedData.values.fullName}`,
      `Mobile: +91 ${submittedData.values.phone}`,
      `Treatment: ${submittedData.values.treatment}`,
      `Doctor: ${doc ? doc.name : "No preference"}`,
      `Preferred Date & Slot: ${submittedData.values.preferredDate} (${submittedData.values.preferredSlot})`,
    ].join("\n");

    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-emerald-700" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
              Request Received · Reference {submittedData.referenceId}
            </p>
            <h3 className="mt-1 text-xl font-bold text-[var(--heading)]">
              Thank you, {submittedData.values.fullName}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--body)]">
              Your appointment <strong>request</strong> for{" "}
              <strong>{loc.name}</strong> has been received. Please note that{" "}
              <strong>your slot is not confirmed</strong> until our front desk
              contacts you by phone call or WhatsApp.
            </p>
            <p className="mt-2 text-xs text-[var(--muted)]">
              Consultation fees are discussed transparently and paid in person at
              the clinic.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                href={buildWhatsappUrl(loc.whatsapp, whatsappSummary)}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#1f8b4c] hover:bg-[#19743f]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Also send this on WhatsApp</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setSubmittedData(null)}
              >
                Submit another request
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* Honeypot field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="appt-website">Website</label>
        <input
          id="appt-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      {serverError && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {serverError}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <FieldWrapper
          id="appt-fullName"
          label="Patient Full Name"
          required
          error={errors.fullName?.message}
        >
          <input
            id="appt-fullName"
            type="text"
            placeholder="e.g., Aarav Mehta"
            className={inputBaseClass}
            {...register("fullName")}
          />
        </FieldWrapper>

        <FieldWrapper
          id="appt-phone"
          label="Mobile Number (India)"
          required
          hint="10-digit number for call or WhatsApp confirmation"
          error={errors.phone?.message}
        >
          <input
            id="appt-phone"
            type="tel"
            inputMode="numeric"
            placeholder="e.g., 9829012345"
            className={inputBaseClass}
            {...register("phone")}
          />
        </FieldWrapper>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FieldWrapper
          id="appt-email"
          label="Email Address (Optional)"
          hint="Receive a copy of your request details"
          error={errors.email?.message}
        >
          <input
            id="appt-email"
            type="email"
            placeholder="you@example.com"
            className={inputBaseClass}
            {...register("email")}
          />
        </FieldWrapper>

        <FieldWrapper
          id="appt-location"
          label="Jaipur Clinic Centre"
          required
          error={errors.locationId?.message}
        >
          <select
            id="appt-location"
            disabled={lockLocation}
            className={inputBaseClass}
            {...register("locationId")}
          >
            {locations.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.name}
              </option>
            ))}
          </select>
        </FieldWrapper>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FieldWrapper
          id="appt-treatment"
          label="Treatment or Concern"
          required
          error={errors.treatment?.message}
        >
          <select
            id="appt-treatment"
            className={inputBaseClass}
            {...register("treatment")}
          >
            <option value="Not sure / General check-up">
              Not sure / General check-up
            </option>
            {treatments.map((t) => (
              <option key={t.slug} value={t.name}>
                {t.name}
              </option>
            ))}
          </select>
        </FieldWrapper>

        <FieldWrapper
          id="appt-doctor"
          label="Preferred Doctor"
          required
          hint={`Showing doctors available at ${currentLocation.shortName}`}
          error={errors.doctorSlug?.message}
        >
          <select
            id="appt-doctor"
            className={inputBaseClass}
            {...register("doctorSlug")}
          >
            <option value="no-preference">No preference (First available)</option>
            {availableDoctors.map((doc) => (
              <option key={doc.slug} value={doc.slug}>
                {doc.name} — {doc.role}
              </option>
            ))}
          </select>
        </FieldWrapper>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <FieldWrapper
          id="appt-patientType"
          label="Visit Type"
          required
          error={errors.patientType?.message}
        >
          <select
            id="appt-patientType"
            className={inputBaseClass}
            {...register("patientType")}
          >
            <option value="new">New Patient</option>
            <option value="existing">Existing Patient</option>
          </select>
        </FieldWrapper>

        <FieldWrapper
          id="appt-date"
          label="Preferred Date"
          required
          error={errors.preferredDate?.message}
        >
          <input
            id="appt-date"
            type="date"
            min={minDate}
            className={inputBaseClass}
            {...register("preferredDate")}
          />
        </FieldWrapper>

        <FieldWrapper
          id="appt-slot"
          label="Preferred Time Slot"
          required
          error={errors.preferredSlot?.message}
        >
          <select
            id="appt-slot"
            className={inputBaseClass}
            {...register("preferredSlot")}
          >
            <option value="Morning">Morning (9:30 AM – 1:00 PM)</option>
            <option value="Afternoon">Afternoon (1:00 PM – 4:30 PM)</option>
            <option value="Evening">Evening (4:30 PM – 7:30 PM)</option>
          </select>
        </FieldWrapper>
      </div>

      <FieldWrapper
        id="appt-message"
        label="Notes or Symptoms (Optional)"
        error={errors.message?.message}
      >
        <textarea
          id="appt-message"
          rows={3}
          placeholder="Briefly share any tooth sensitivity, pain, or preferred timings..."
          className={inputBaseClass}
          {...register("message")}
        />
      </FieldWrapper>

      <div>
        <label className="flex items-start gap-2.5 text-xs text-[var(--body)] sm:text-sm">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 rounded border-[var(--border-strong)] text-[var(--primary)]"
            {...register("consent")}
          />
          <span>
            I understand this is an appointment request and consent to{" "}
            {siteConfig.name} contacting me by phone or WhatsApp to confirm my
            visit.
          </span>
        </label>
        {errors.consent && (
          <p role="alert" className="mt-1 text-xs font-medium text-[var(--danger)]">
            {errors.consent.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" disabled={isSubmitting} size="lg">
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending Request...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Request Appointment</span>
            </>
          )}
        </Button>

        <a
          href={buildWhatsappUrl(
            currentLocation.whatsapp,
            `Hello ${siteConfig.name} (${currentLocation.shortName}), I would like to book an appointment.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1f8b4c] hover:underline"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Prefer WhatsApp? Chat now</span>
        </a>
      </div>
    </form>
  );
}
