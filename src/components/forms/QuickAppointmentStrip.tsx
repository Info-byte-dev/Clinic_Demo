"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Calendar } from "lucide-react";
import { locations } from "@/data/locations";
import { treatments } from "@/data/treatments";
import { useLocationContext } from "@/components/providers/LocationProvider";
import { Button } from "@/components/ui/Button";
import { inputBaseClass } from "./FormFields";

export function QuickAppointmentStrip() {
  const router = useRouter();
  const { selectedLocationId } = useLocationContext();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [locationId, setLocationId] = useState(selectedLocationId);
  const [treatment, setTreatment] = useState("Not sure / General check-up");
  const [date, setDate] = useState("");

  const minDate = new Date().toISOString().split("T")[0];

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (name.trim()) params.set("name", name.trim());
    if (phone.trim()) params.set("phone", phone.trim());
    if (locationId) params.set("location", locationId);
    if (treatment) params.set("treatment", treatment);
    if (date) params.set("date", date);
    router.push(`/appointment?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleContinue}
      aria-label="Quick appointment request"
      className="rounded-2xl border border-[var(--border)] bg-white p-4 shadow-[0_14px_40px_rgba(22,43,58,0.08)] sm:p-6"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="font-heading text-sm font-semibold text-[var(--heading)]">
          Quick Appointment Request
        </p>
        <span className="text-xs text-[var(--muted)]">
          Pre-fills your full request form · Pay in person at the clinic
        </span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        <div>
          <label htmlFor="quick-name" className="sr-only">
            Your Name
          </label>
          <input
            id="quick-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className={inputBaseClass}
          />
        </div>
        <div>
          <label htmlFor="quick-phone" className="sr-only">
            Mobile Number
          </label>
          <input
            id="quick-phone"
            type="tel"
            inputMode="numeric"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit mobile"
            className={inputBaseClass}
          />
        </div>
        <div>
          <label htmlFor="quick-location" className="sr-only">
            Preferred Location
          </label>
          <select
            id="quick-location"
            value={locationId}
            onChange={(e) => setLocationId(e.target.value)}
            className={inputBaseClass}
          >
            {locations.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.shortName}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="quick-treatment" className="sr-only">
            Treatment
          </label>
          <select
            id="quick-treatment"
            value={treatment}
            onChange={(e) => setTreatment(e.target.value)}
            className={inputBaseClass}
          >
            <option value="Not sure / General check-up">
              General check-up
            </option>
            {treatments.map((t) => (
              <option key={t.slug} value={t.name}>
                {t.shortName}
              </option>
            ))}
          </select>
        </div>
        <div className="relative">
          <label htmlFor="quick-date" className="sr-only">
            Preferred Date
          </label>
          <div
            className={`${inputBaseClass} flex min-h-[42px] items-center justify-between gap-2`}
          >
            <span
              className={
                date ? "text-[var(--heading)]" : "text-[var(--muted)]/80"
              }
            >
              {date
                ? new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })
                : "Preferred date"}
            </span>
            <Calendar
              className="h-4 w-4 shrink-0 text-[var(--muted)]"
              aria-hidden="true"
            />
          </div>
          <input
            id="quick-date"
            type="date"
            min={minDate}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            onClick={(e) => {
              try {
                e.currentTarget.showPicker?.();
              } catch {
                // Ignore on browsers where showPicker is unsupported
              }
            }}
            aria-label="Preferred Date"
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </div>
        <Button type="submit" className="w-full">
          <span>Continue</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </form>
  );
}
