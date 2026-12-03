import { NextResponse } from "next/server";
import { Resend } from "resend";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_ENQUIRY_TYPES = new Set([
  "Sponsorship",
  "Technical Partnership",
  "Collaboration",
  "Other",
]);

interface ContactPayload {
  fullName?: unknown;
  companyName?: unknown;
  email?: unknown;
  phone?: unknown;
  enquiryType?: unknown;
  message?: unknown;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request payload." },
      { status: 400 },
    );
  }

  const fullName =
    typeof body.fullName === "string" ? body.fullName.trim() : "";
  const companyName =
    typeof body.companyName === "string" ? body.companyName.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const enquiryType =
    typeof body.enquiryType === "string" ? body.enquiryType.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (fullName.length < 2) {
    return NextResponse.json(
      { error: "Please provide a valid full name." },
      { status: 400 },
    );
  }
  if (!companyName) {
    return NextResponse.json(
      { error: "Please provide your company or organization name." },
      { status: 400 },
    );
  }
  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { error: "Please provide a valid email address." },
      { status: 400 },
    );
  }
  if (phone.replace(/\D/g, "").length < 7) {
    return NextResponse.json(
      { error: "Please provide a valid phone number." },
      { status: 400 },
    );
  }
  if (!ALLOWED_ENQUIRY_TYPES.has(enquiryType)) {
    return NextResponse.json(
      { error: "Please select a valid enquiry type." },
      { status: 400 },
    );
  }
  if (message.length < 10) {
    return NextResponse.json(
      { error: "Message must be at least 10 characters." },
      { status: 400 },
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const sponsorshipEmail = process.env.SPONSORSHIP_EMAIL;

  if (!resendApiKey || !sponsorshipEmail) {
    return NextResponse.json(
      {
        error:
          "Email delivery is not configured on this environment yet. Set RESEND_API_KEY and SPONSORSHIP_EMAIL in your environment variables to enable enquiry submission.",
      },
      { status: 503 },
    );
  }

  try {
    const resend = new Resend(resendApiKey);
    const { error } = await resend.emails.send({
      from:
        process.env.RESEND_FROM_EMAIL ||
        "KNIGHTS Motorsport <onboarding@resend.dev>",
      to: [sponsorshipEmail],
      replyTo: email,
      subject: `[KNIGHTS ${enquiryType}] Enquiry from ${companyName} (${fullName})`,
      text: [
        `KNIGHTS MOTORSPORT — SPONSORSHIP / PARTNERSHIP ENQUIRY`,
        `----------------------------------------------------`,
        `Full Name:     ${fullName}`,
        `Company Name:  ${companyName}`,
        `Email:         ${email}`,
        `Phone:         ${phone}`,
        `Enquiry Type:  ${enquiryType}`,
        ``,
        `Message:`,
        message,
      ].join("\n"),
      html: `
        <div style="font-family: Inter, Arial, sans-serif; background:#080808; color:#ffffff; padding:24px; border:1px solid #262626;">
          <p style="color:#FF6B00; font-size:12px; font-weight:700; letter-spacing:0.2em; margin:0 0 8px;">KNIGHTS MOTORSPORTS | SREC</p>
          <h2 style="margin:0 0 20px; font-size:22px;">New ${escapeHtml(enquiryType)} Enquiry</h2>
          <table style="width:100%; border-collapse:collapse; font-size:14px;">
            <tr><td style="padding:8px 0; color:#A1A1A1; width:140px;">Full Name</td><td style="padding:8px 0;">${escapeHtml(fullName)}</td></tr>
            <tr><td style="padding:8px 0; color:#A1A1A1;">Company</td><td style="padding:8px 0;">${escapeHtml(companyName)}</td></tr>
            <tr><td style="padding:8px 0; color:#A1A1A1;">Email</td><td style="padding:8px 0;">${escapeHtml(email)}</td></tr>
            <tr><td style="padding:8px 0; color:#A1A1A1;">Phone</td><td style="padding:8px 0;">${escapeHtml(phone)}</td></tr>
            <tr><td style="padding:8px 0; color:#A1A1A1;">Enquiry Type</td><td style="padding:8px 0; color:#FF6B00; font-weight:600;">${escapeHtml(enquiryType)}</td></tr>
          </table>
          <div style="margin-top:20px; padding:16px; background:#111111; border-left:3px solid #FF6B00;">
            <p style="margin:0 0 6px; font-size:12px; color:#A1A1A1; text-transform:uppercase;">Message</p>
            <p style="margin:0; line-height:1.6; white-space:pre-wrap;">${escapeHtml(message)}</p>
          </div>
        </div>
      `,
    });

    if (error) {
      return NextResponse.json(
        {
          error:
            "Failed to dispatch enquiry via email provider. Please try again later.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json(
      {
        message:
          "Thank you. Your enquiry has been delivered to the KNIGHTS sponsorship team.",
      },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      {
        error:
          "Unexpected server error while sending enquiry. Please try again later.",
      },
      { status: 500 },
    );
  }
}
