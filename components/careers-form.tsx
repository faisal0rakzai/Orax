"use client";

import { useState, type FormEvent } from "react";
import { careerSchema } from "@/lib/forms";

export function CareersForm() {
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState<"error" | "success" | "">("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("");
    setStatusType("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const parsed = careerSchema.safeParse({
      name: data.get("name"),
      email: data.get("email"),
      phone: data.get("phone"),
      area: data.get("area"),
      location: data.get("location"),
      message: data.get("message"),
    });
    const file = data.get("resume");
    if (!parsed.success) {
      setStatus(parsed.error.issues[0]?.message || "Please review the form fields.");
      setStatusType("error");
      return;
    }
    if (!(file instanceof File) || file.size === 0) {
      setStatus("Attach your CV or resume to continue.");
      setStatusType("error");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setStatus("The file must be 5 MB or smaller.");
      setStatusType("error");
      return;
    }
    setSending(true);
    try {
      const response = await fetch("/api/careers", { method: "POST", body: data });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Your application could not be sent.");
      form.reset();
      setStatus("Your application has been sent. The ORAX team can follow up using the details you provided.");
      setStatusType("success");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Your application could not be sent. Please try again later.");
      setStatusType("error");
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="form-shell" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="form-field"><label htmlFor="career-name">Name</label><input id="career-name" name="name" autoComplete="name" required minLength={2} maxLength={120} /></div>
        <div className="form-field"><label htmlFor="career-email">Email</label><input id="career-email" name="email" type="email" autoComplete="email" required maxLength={254} /></div>
        <div className="form-field"><label htmlFor="career-phone">Phone <span className="optional-label">Optional</span></label><input id="career-phone" name="phone" type="tel" autoComplete="tel" maxLength={60} /></div>
        <div className="form-field"><label htmlFor="career-location">Location <span className="optional-label">Optional</span></label><input id="career-location" name="location" autoComplete="address-level2" maxLength={160} /></div>
        <div className="form-field form-field--full"><label htmlFor="career-area">Area of interest</label><input id="career-area" name="area" required minLength={2} maxLength={160} placeholder="For example, engineering or project management" /></div>
        <div className="form-field form-field--full"><label htmlFor="career-message">Tell us about your experience</label><textarea id="career-message" name="message" rows={5} required minLength={10} maxLength={4000} /></div>
        <div className="form-field form-field--full"><label htmlFor="career-resume">CV or resume</label><input id="career-resume" name="resume" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" required /><p className="form-hint">PDF, DOC or DOCX · maximum 5 MB. Your file is sent only when the email service is configured.</p></div>
      </div>
      <div className="form-footer"><button type="submit" className="button button--dark form-submit" disabled={sending}>{sending ? "Sending…" : "Submit application"}</button><p className={`form-status${statusType ? ` form-status--${statusType}` : ""}`} role="status" aria-live="polite">{status || "This form accepts expressions of interest; it does not advertise a specific vacancy."}</p></div>
    </form>
  );
}
