import { Resend } from "resend";

interface SendEmailParams {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
}

export async function sendClinicEmail({
  to,
  subject,
  text,
  replyTo,
}: SendEmailParams): Promise<{ delivered: boolean; mode: "resend" | "mock" }> {
  const apiKey = process.env.RESEND_API_KEY;
  const fromAddress =
    process.env.EMAIL_FROM || "Aanya Dental Care <onboarding@resend.dev>";

  if (!apiKey) {
    console.info("[EMAIL MOCK - No RESEND_API_KEY configured]", {
      from: fromAddress,
      to,
      replyTo,
      subject,
      text,
    });
    return { delivered: true, mode: "mock" };
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: fromAddress,
    to,
    subject,
    text,
    replyTo,
  });

  if (error) {
    throw new Error(error.message || "Failed to send email via Resend");
  }

  return { delivered: true, mode: "resend" };
}
