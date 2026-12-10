import { PageHero } from "@/components/page-hero";
import { CareersForm } from "@/components/careers-form";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Careers", "Share an expression of interest with ORAX. This page does not advertise a specific vacancy.", "/careers");

export default function CareersPage() {
  return (
    <>
      <PageHero eyebrow="Careers" title="Bring your perspective to the built environment." description="ORAX welcomes expressions of interest from people across construction, engineering, design and project management. No specific vacancy is advertised here." crumbs={[{ label: "Careers" }]} />
      <section className="section"><div className="section-inner form-layout"><aside className="form-aside"><p className="eyebrow"><span className="eyebrow-mark" />Expression of interest</p><h2>Tell us where you could contribute.</h2><p>Share your area of interest, experience and location. The form accepts PDF, DOC or DOCX CVs up to 5 MB. Your application is sent only when ORAX configures its email service.</p><div className="form-placeholder"><strong>No current vacancies listed.</strong><span>This form does not imply an open role or guaranteed response. Verified openings can be added when supplied.</span></div></aside><CareersForm /></div></section>
    </>
  );
}
