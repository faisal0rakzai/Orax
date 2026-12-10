import { PageHero } from "@/components/page-hero";
import { InquiryForm } from "@/components/inquiry-form";
import { pageMetadata } from "@/lib/metadata";

type SearchParams = { searchParams: Promise<{ type?: string }> };
export const metadata = pageMetadata("Contact ORAX", "Send a project, general business or partnership inquiry to ORAX.", "/contact");

export default async function ContactPage({ searchParams }: SearchParams) {
  const { type } = await searchParams;
  const initialType = type === "general" || type === "partnership" ? type : "project";
  return (
    <>
      <PageHero eyebrow="Contact" title="Start with a conversation." description="Share a project brief, a general business question or a partnership opportunity. The team can respond once verified email delivery details are configured." crumbs={[{ label: "Contact" }]} />
      <section className="section"><div className="section-inner form-layout"><aside className="form-aside"><p className="eyebrow"><span className="eyebrow-mark" />Tell us what you have in mind</p><h2>Good projects begin with a clear brief.</h2><p>Choose the inquiry type and include the information that will help frame the conversation. Avoid sending confidential or sensitive information through this public form.</p><div className="form-placeholder"><strong>Contact details to be supplied.</strong><span>ORAX has not provided a verified address, phone number, email address or social profile for publication.</span></div><div className="form-placeholder" style={{ marginTop: 12 }}><strong>Social links to be supplied.</strong><span>Official social channels will be linked once their URLs are confirmed.</span></div></aside><InquiryForm initialType={initialType} /></div></section>
    </>
  );
}
