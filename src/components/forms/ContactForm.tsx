"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { contactSchema, type ContactFormValues } from "@/lib/validation";
import { Button } from "@/components/ui/Button";
import { FieldWrapper, inputBaseClass } from "./FormFields";

export function ContactForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      website: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setServerError(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const payload = await response.json();
      if (!response.ok) {
        setServerError(payload.error || "Unable to send your message.");
        return;
      }
      setSent(true);
      reset();
    } catch {
      setServerError("Network error. Please call our Jaipur helpline directly.");
    }
  };

  if (sent) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" />
          <div>
            <h3 className="text-lg font-semibold text-[var(--heading)]">
              Message sent
            </h3>
            <p className="mt-1 text-sm text-[var(--body)]">
              Thank you for reaching out. Our reception team will reply by email or
              phone during clinic hours.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="mt-4"
              onClick={() => setSent(false)}
            >
              Send another message
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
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
          id="contact-name"
          label="Your Name"
          required
          error={errors.name?.message}
        >
          <input
            id="contact-name"
            type="text"
            placeholder="Full name"
            className={inputBaseClass}
            {...register("name")}
          />
        </FieldWrapper>

        <FieldWrapper
          id="contact-phone"
          label="Mobile Number"
          required
          error={errors.phone?.message}
        >
          <input
            id="contact-phone"
            type="tel"
            inputMode="numeric"
            placeholder="10-digit mobile number"
            className={inputBaseClass}
            {...register("phone")}
          />
        </FieldWrapper>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FieldWrapper
          id="contact-email"
          label="Email Address"
          required
          error={errors.email?.message}
        >
          <input
            id="contact-email"
            type="email"
            placeholder="you@example.com"
            className={inputBaseClass}
            {...register("email")}
          />
        </FieldWrapper>

        <FieldWrapper
          id="contact-subject"
          label="Subject"
          required
          error={errors.subject?.message}
        >
          <input
            id="contact-subject"
            type="text"
            placeholder="e.g., Question about aligners"
            className={inputBaseClass}
            {...register("subject")}
          />
        </FieldWrapper>
      </div>

      <FieldWrapper
        id="contact-message"
        label="Message"
        required
        error={errors.message?.message}
      >
        <textarea
          id="contact-message"
          rows={4}
          placeholder="How can our Jaipur team help you?"
          className={inputBaseClass}
          {...register("message")}
        />
      </FieldWrapper>

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Send Message</span>
          </>
        )}
      </Button>
    </form>
  );
}
