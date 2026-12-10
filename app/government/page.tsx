import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Government & public sector", "Explore ORAX's public-sector opportunity areas, procurement approach and institutional partnership scope.", "/government");
const scope = ["Public infrastructure opportunities", "Government construction tenders", "Civil works", "Public buildings", "Engineering assignments", "Procurement and bidding approach", "Institutional partnerships"];

export default function GovernmentPage() {
  return (
    <>
      <PageHero eyebrow="Public sector" title="Built around public purpose." description="A professional starting point for public infrastructure opportunities, government construction tenders, civil works, public buildings and engineering assignments." crumbs={[{ label: "Government & public sector" }]} primaryHref="/contact?type=partnership" primaryLabel="Discuss an opportunity" />
      <section className="section"><div className="section-inner intro-split"><div className="intro-split__aside"><p className="eyebrow"><span className="eyebrow-mark" />Procurement and bidding</p><p className="intro-split__statement">A requirements-led approach to public opportunities.</p></div><div className="intro-split__body body-copy"><p>Public procurement begins with a clear understanding of the opportunity, qualification criteria, scope, submission requirements and delivery obligations. ORAX can review the project context and organize a response around the published requirements.</p><p>Any participation depends on the specific tender, applicable laws, verified eligibility and required registrations. These details must be confirmed for each opportunity before a bid is made.</p><div className="form-placeholder"><strong>Credentials to be verified.</strong><span>No government registration, approved-contractor status, existing public contract, client relationship or tender award is claimed on this website.</span></div></div></div></section>
      <section className="section section--mist"><div className="section-inner"><Reveal><SectionHeading eyebrow="Opportunity areas" title="Public work, clearly scoped." description="The following areas reflect the service scope in the ORAX brief. They do not imply an existing tender, award, or institutional relationship." /></Reveal><div className="service-card-grid">{scope.map((item, index) => <Reveal key={item} delay={(index % 3) * .04}><article className="service-card"><div className="service-card__top"><span>0{index + 1} / SCOPE</span><span>ORAX</span></div><h3>{item}</h3><p>Scope, qualification and procurement route to be confirmed for each opportunity.</p></article></Reveal>)}</div></div></section>
      <section className="section section--compact"><div className="section-inner cta-panel"><h2>Have an opportunity to discuss?</h2><div><p>Share the public-sector scope and the applicable procurement information. ORAX can begin with a requirements review.</p><Link href="/contact?type=partnership" className="button button--lime">Start a conversation <ArrowUpRight size={16} /></Link></div></div></section>
    </>
  );
}
