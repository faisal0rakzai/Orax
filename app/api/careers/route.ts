import { NextResponse } from "next/server";
import { careerSchema, escapeHtml } from "@/lib/forms";

export const runtime = "nodejs";
export const maxDuration = 30;
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const MIME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);
const EXTENSIONS = new Set(["pdf", "doc", "docx"]);

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "The submitted form could not be read." }, { status: 400 });
  }
  const parsed = careerSchema.safeParse({
    name: form.get("name"),
    email: form.get("email"),
    phone: form.get("phone") ?? "",
    area: form.get("area"),
    location: form.get("location") ?? "",
    message: form.get("message"),
  });
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Please review the submitted details." }, { status: 400 });
  }

  const file = form.get("resume");
  if (!(file instanceof File) || file.size === 0) return NextResponse.json({ error: "Attach your CV or resume to continue." }, { status: 400 });
  if (file.size > MAX_FILE_SIZE) return NextResponse.json({ error: "The attached file must be 5 MB or smaller." }, { status: 400 });
  const extension = file.name.split(".").pop()?.toLowerCase() || "";
  if (!EXTENSIONS.has(extension) || !MIME_TYPES.has(file.type)) {
    return NextResponse.json({ error: "Attach a PDF, DOC or DOCX file." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.CAREERS_EMAIL;
  if (!apiKey || !from || !to) {
    return NextResponse.json({ error: "Email delivery is not configured yet. Your application has not been sent." }, { status: 503 });
  }

  const html = [
    "<h2>ORAX expression of interest</h2>",
    `<p><strong>Name:</strong> ${escapeHtml(parsed.data.name)}</p>`,
    `<p><strong>Email:</strong> ${escapeHtml(parsed.data.email)}</p>`,
    parsed.data.phone ? `<p><strong>Phone:</strong> ${escapeHtml(parsed.data.phone)}</p>` : "",
    `<p><strong>Area of interest:</strong> ${escapeHtml(parsed.data.area)}</p>`,
    parsed.data.location ? `<p><strong>Location:</strong> ${escapeHtml(parsed.data.location)}</p>` : "",
    `<p><strong>Experience:</strong></p><p>${escapeHtml(parsed.data.message).replace(/\n/g, "<br>")}</p>`,
  ].join("");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: parsed.data.email,
        subject: `[ORAX careers] Interest — ${parsed.data.name}`,
        html,
        attachments: [{ filename: file.name.replace(/[\r\n]/g, "_"), content: Buffer.from(await file.arrayBuffer()).toString("base64") }],
      }),
      cache: "no-store",
    });
    if (!response.ok) {
      return NextResponse.json({ error: "The email service did not accept this application. Please try again later." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "The email service could not be reached. Please try again later." }, { status: 502 });
  }
}
