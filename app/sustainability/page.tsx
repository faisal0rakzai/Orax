import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Sustainability", "ORAX's stated focus on sustainable construction, environmental responsibility, safety, quality and innovation.", "/sustainability");
const focus = [
  ["Sustainable construction", "Consider material use, durability, adaptability and long-term building performance in project decisions."],
  ["Environmental responsibility", "Make environmental requirements visible during planning and coordinate them with the project scope."],
  ["Safety philosophy", "Bring safety into project conversations early and keep it in view through planning and delivery."],
  ["Quality management", "Define what quality means for the project and make the relevant reviews and responsibilities clear."],
  ["Innovation and technology", "Use appropriate tools and methods to improve coordination, communication and technical understanding."],
];

export default function SustainabilityPage() {
  return (
    <>
      <PageHero eyebrow="Sustainability" title="Consider what a project leaves behind." description="Environmental responsibility, safety, quality and innovation belong in the same conversation as design and delivery." crumbs={[{ label: "Sustainability" }]} primaryHref="/contact" primaryLabel="Discuss our approach" />
      <section className="section"><div className="section-inner"><SectionHeading eyebrow="Areas of attention" title="Good decisions extend beyond handover." description="These focus areas reflect the sustainability and quality topics in the ORAX brief. No certification, measured target or verified outcome is claimed here." /><div className="service-list">{focus.map(([title, description], index) => <article className="service-row" key={title}><span className="service-row__num">0{index + 1}</span><h3>{title}</h3><p>{description}</p><span className="service-row__icon" aria-hidden="true">↗</span></article>)}</div></div></section>
      <section className="section section--mist"><div className="section-inner intro-split"><div className="intro-split__aside"><p className="eyebrow"><span className="eyebrow-mark" />Verification</p><p className="intro-split__statement">Clear reporting starts with clear evidence.</p></div><div className="intro-split__body body-copy"><p>Project-specific environmental targets, safety procedures, quality certifications and measured performance should be added only when ORAX has verified information to publish.</p><div className="form-placeholder"><strong>Company evidence to be supplied.</strong><span>Certifications, licenses, policies and performance data have not been provided for this website.</span></div></div></div></section>
    </>
  );
}
