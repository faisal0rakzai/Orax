"use client";

import { useState, type FormEvent } from "react";
import { contactSchema, inquiryTypeSchema } from "@/lib/forms";

type InquiryType = "project" | "general" | "partnership";

export function InquiryForm({ initialType = "project" }: { initialType?: InquiryType }) {
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState<"error" | "success" | "">("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("");
    setStatusType("");
    const form = event.currentTarget;
    const raw = Object.fromEntries(new FormData(form).entries());
    const parsed = contactSchema.safeParse({
      name: raw.name,
      email: raw.email,
      phone: raw.phone,
      organization: raw.organization,
      inquiryType: inquiryTypeSchema.safeParse(raw.inquiryType).success ? raw.inquiryType : initialType,
      message: raw.message,
    });
    if (!parsed.success) {
      setStatus(parsed.error.issues[0]?.message || "Please review the form fields.");
      setStatusType("error");
      return;
    }
    setSending(true);
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Your message could not be sent.");
      form.reset();
      setStatus("Your inquiry has been sent. The ORAX team can follow up using the details you provided.");
      setStatusType("success");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Your message could not be sent. Please try again later.");
      setStatusType("error");
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="form-shell" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="form-field"><label htmlFor="contact-name">Name</label><input id="contact-name" name="name" autoComplete="name" required minLength={2} maxLength={120} /></div>
        <div className="form-field"><label htmlFor="contact-email">Email</label><input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} /></div>
        <div className="form-field"><label htmlFor="contact-organization">Organization <span className="optional-label">Optional</span></label><input id="contact-organization" name="organization" autoComplete="organization" maxLength={160} /></div>
        <div className="form-field"><label htmlFor="contact-phone">Phone <span className="optional-label">Optional</span></label><input id="contact-phone" name="phone" type="tel" autoComplete="tel" maxLength={60} /></div>
        <div className="form-field form-field--full"><label htmlFor="contact-type">Inquiry type</label><select id="contact-type" name="inquiryType" defaultValue={initialType}><option value="project">Project inquiry</option><option value="general">General business inquiry</option><option value="partnership">Partnership inquiry</option></select></div>
        <div className="form-field form-field--full"><label htmlFor="contact-message">How can we help?</label><textarea id="contact-message" name="message" required minLength={10} maxLength={5000} rows={5} /></div>
      </div>
      <div className="form-footer">
        <button type="submit" className="button button--dark form-submit" disabled={sending}>{sending ? "Sending…" : "Send inquiry"}</button>
        <p className={`form-status${statusType ? ` form-status--${statusType}` : ""}`} role="status" aria-live="polite">{status || "Your details are used only to respond to this inquiry. Email delivery requires ORAX's verified email configuration."}</p>
      </div>
    </form>
  );
}
