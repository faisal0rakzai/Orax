import { NextResponse } from "next/server";
import { contactSchema, escapeHtml } from "@/lib/forms";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return NextResponse.json({ error: "The request body must be valid JSON." }, { status: 400 });
  }
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Please review the submitted details." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.CONTACT_EMAIL;
  if (!apiKey || !from || !to) {
    return NextResponse.json({ error: "Email delivery is not configured yet. Your inquiry has not been sent." }, { status: 503 });
  }

  const inquiryLabel = { project: "Project inquiry", general: "General business inquiry", partnership: "Partnership inquiry" }[parsed.data.inquiryType];
  const html = [
    `<h2>${escapeHtml(inquiryLabel)}</h2>`,
    `<p><strong>Name:</strong> ${escapeHtml(parsed.data.name)}</p>`,
    `<p><strong>Email:</strong> ${escapeHtml(parsed.data.email)}</p>`,
    parsed.data.phone ? `<p><strong>Phone:</strong> ${escapeHtml(parsed.data.phone)}</p>` : "",
    parsed.data.organization ? `<p><strong>Organization:</strong> ${escapeHtml(parsed.data.organization)}</p>` : "",
    `<p><strong>Message:</strong></p><p>${escapeHtml(parsed.data.message).replace(/\n/g, "<br>")}</p>`,
  ].join("");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: parsed.data.email, subject: `[ORAX website] ${inquiryLabel} — ${parsed.data.name}`, html }),
      cache: "no-store",
    });
    if (!response.ok) {
      return NextResponse.json({ error: "The email service did not accept this inquiry. Please try again later." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "The email service could not be reached. Please try again later." }, { status: 502 });
  }
}
