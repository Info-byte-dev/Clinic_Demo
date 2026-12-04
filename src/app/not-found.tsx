import React from "react";
import { Calendar, Home } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="py-20 sm:py-28">
      <Container className="text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-[var(--primary)]">
          404 · Page Not Found
        </p>
        <h1 className="mt-3 text-3xl font-bold text-[var(--heading)] sm:text-5xl">
          We couldn&apos;t find that page
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base text-[var(--body)]">
          The link may have moved or been mistyped. You can return to our home page
          or request an appointment at any of our Jaipur centres.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/">
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Button>
          <Button href="/appointment" variant="outline">
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <span>Book Appointment</span>
          </Button>
        </div>
      </Container>
    </section>
  );
}
