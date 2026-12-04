import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";
import { sendClinicEmail } from "@/lib/mailer";
import { siteConfig } from "@/config/site";

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "local-client";
    const limit = checkRateLimit(`contact:${ip}`, 8, 10 * 60 * 1000);
    if (!limit.allowed) {
      return NextResponse.json(
        {
          error: `Too many messages sent. Please wait ${limit.retryAfterSeconds} seconds.`,
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please check the highlighted fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    if (data.website && data.website.length > 0) {
      return NextResponse.json({ ok: true });
    }

    const recipient = process.env.DEFAULT_NOTIFY_EMAIL || siteConfig.mainEmail;
    const text = [
      `New Contact Enquiry – ${siteConfig.name}`,
      `----------------------------------------`,
      `Name: ${data.name}`,
      `Phone: +91 ${data.phone}`,
      `Email: ${data.email}`,
      `Subject: ${data.subject}`,
      ``,
      `Message:`,
      data.message,
    ].join("\n");

    const result = await sendClinicEmail({
      to: recipient,
      subject: `[Contact] ${data.subject} – ${data.name}`,
      text,
      replyTo: data.email,
    });

    return NextResponse.json({ ok: true, mode: result.mode });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Unable to send your message right now. Please call us directly." },
      { status: 500 }
    );
  }
}
