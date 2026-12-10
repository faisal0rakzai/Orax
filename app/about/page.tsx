import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("About ORAX", "Learn about ORAX’s approach to construction, development, engineering and the built environment.", "/about");

const values = [
  { number: "01", title: "Clarity", text: "Make scope, decisions and responsibilities easier to understand." },
  { number: "02", title: "Coordination", text: "Connect disciplines early so that design and delivery inform one another." },
  { number: "03", title: "Care", text: "Consider quality, safety and long-term use throughout the project." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About ORAX" title="A connected view of the built environment." description="ORAX brings together construction, development, engineering, design and infrastructure around a clear project brief." crumbs={[{ label: "About ORAX" }]} primaryHref="/services" primaryLabel="Explore capabilities" />
      <section className="section section--compact"><div className="section-inner intro-split"><div className="intro-split__aside"><p className="eyebrow"><span className="eyebrow-mark" />Company overview</p><p className="intro-split__statement">A forward-looking approach to planning and delivering places.</p></div><div className="intro-split__body body-copy"><p>ORAX works across the built environment, with a stated scope spanning global construction, property development, infrastructure, civil engineering, architecture, project management and contracting.</p><p>The company brings these capabilities together through a coordinated approach. Each engagement begins with the client’s brief and the practical conditions that shape the work.</p><p>Verified registration information, leadership details, locations and operating history will be added when ORAX supplies approved material.</p></div></div></section>
      <section className="section section--mist"><div className="section-inner"><Reveal><SectionHeading eyebrow="Our direction" title="Purpose first. Delivery in view." description="A clear ambition and a disciplined project process can help connect the big idea with the decisions that make it real." /></Reveal><div className="value-grid">{values.map((value, index) => <Reveal key={value.number} delay={index * .06}><article className="value-card"><span>{value.number} / PRINCIPLE</span><h3>{value.title}</h3><p>{value.text}</p></article></Reveal>)}</div><div className="career-callout" style={{ marginTop: 42 }}><h3>Vision</h3><p>Bring a global outlook to the built environment while responding to local context, stakeholders and project requirements.</p><h3>Mission</h3><p>Bring project disciplines together to plan, coordinate and deliver work around the brief and its requirements.</p></div></div></section>
      <section className="section"><div className="section-inner feature-band"><div className="feature-band__copy"><p className="eyebrow"><span className="eyebrow-mark" />Business strategy</p><h2>Work from the whole picture.</h2><p>ORAX’s stated service scope connects public and private-sector contracting with design, engineering, development and project management. The website presents these capabilities without claiming specific registrations, contracts, clients or past performance.</p><Link href="/government" className="text-link">Public-sector approach <ArrowUpRight size={15} /></Link></div><div className="feature-band__art" aria-hidden="true" /></div></section>
      <section className="section section--compact section--mist"><div className="section-inner"><SectionHeading eyebrow="Leadership" title="The people behind ORAX." description="Verified leadership biographies and photographs have not yet been supplied. Approved profiles can be added here without changing the page structure." /><div className="form-placeholder"><strong>Leadership profiles to be supplied.</strong><span>No names, roles or credentials are shown until ORAX provides verified details.</span></div></div></section>
    </>
  );
}
