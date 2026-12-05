import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { CONTACT_SUBJECTS } from "@/config/contact";
import { siteConfig } from "@/config/site";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);
}

function reply(success: boolean, message: string, status = 200) {
  return NextResponse.json({ success, message }, { status });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return reply(false, "Invalid request.", 400);

  // Honeypot filled in: pretend it worked so bots do not retry.
  if (body.website) return reply(true, "Message sent.");

  const firstName = clean(body.name, 80);
  const lastName = clean(body.lastName, 80);
  const email = clean(body.email, 160);
  const phone = clean(body.phone, 30);
  const subject = clean(body.subject, 80);
  const message = clean(body.message, 5000);

  if (!firstName || !message || !EMAIL_PATTERN.test(email)) {
    return reply(false, "Please enter your name, a valid email address and a message.", 400);
  }
  if (!(CONTACT_SUBJECTS as readonly string[]).includes(subject)) {
    return reply(false, "Please choose a subject.", 400);
  }

  const { EMAIL_USER, EMAIL_PASS } = process.env;
  if (!EMAIL_USER || !EMAIL_PASS) {
    console.error("Contact form: EMAIL_USER and EMAIL_PASS are not set.");
    return reply(false, "The contact form is temporarily unavailable.", 503);
  }

  const fullName = `${firstName} ${lastName}`.trim();
  const fields: [string, string][] = [
    ["Name", fullName],
    ["Email", email],
    ["Phone", phone || "Not provided"],
    ["Subject", subject],
  ];

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: EMAIL_USER, pass: EMAIL_PASS }, // EMAIL_PASS must be a Gmail App Password
    });

    await transporter.sendMail({
      from: EMAIL_USER,
      to: siteConfig.email,
      replyTo: email,
      subject: `New website inquiry: ${subject} from ${fullName}`,
      text: `${fields.map(([label, value]) => `${label}: ${value}`).join("\n")}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: sans-serif; color: #333; max-width: 600px; border: 1px solid #eaeaea; padding: 20px; border-radius: 8px;">
          <h3 style="color: #0F172A; margin-top: 0;">New Contact Form Submission</h3>
          ${fields.map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`).join("")}
          <hr style="border: 0; border-top: 1px solid #eaeaea; margin: 20px 0;" />
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-wrap; background: #f9f9f9; padding: 15px; border-radius: 4px;">${escapeHtml(message)}</p>
        </div>
      `,
    });

    return reply(true, "Message sent.");
  } catch (error) {
    console.error("Contact form: failed to send email.", error);
    return reply(false, "We could not send your message.", 500);
  }
}
