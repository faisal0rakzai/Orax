import Link from "next/link";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
import { HomeHero } from "@/components/home-hero";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { services, conceptProjects } from "@/data/site-content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Building the future. Engineering possibilities.", "ORAX brings together construction, property development, engineering, design and infrastructure through a forward-looking approach to the built environment.", "/");

const divisions = [
  { number: "01", title: "Build", text: "Construction planning and delivery shaped around the brief." },
  { number: "02", title: "Develop", text: "Property and place concepts aligned with their context." },
  { number: "03", title: "Engineer", text: "Technical thinking that connects design intent to buildability." },
  { number: "04", title: "Coordinate", text: "Project management across people, scope and decisions." },
];

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <section id="intro" className="section section--compact">
        <div className="section-inner intro-split">
          <div className="intro-split__aside"><p className="eyebrow"><span className="eyebrow-mark" />A connected built environment</p><p className="intro-split__statement">One coordinated approach to how places are imagined, engineered and built.</p></div>
          <div className="intro-split__body body-copy"><p>ORAX brings construction, property development, engineering, design and infrastructure into a shared project conversation. The aim is a clearer path from early brief to coordinated delivery.</p><p>Each project begins with its requirements, setting and intended use. The work then moves through the decisions that connect design quality with technical planning and buildability. Our ambition is to bring a global outlook to the built environment while respecting each site’s local context, stakeholders and delivery requirements.</p><Link href="/about" className="text-link">Discover ORAX <ArrowUpRight size={15} /></Link></div>
        </div>
      </section>

      <section className="section section--mist">
        <div className="section-inner">
          <Reveal><SectionHeading eyebrow="What we bring together" title="Different disciplines. One direction." description="Construction, development, engineering and project coordination work best when the decisions connect." /></Reveal>
          <div className="division-grid">{divisions.map((item, index) => <Reveal key={item.number} delay={index * .04}><article className="division-card"><span className="division-card__number">{item.number} / ORAX</span><h3>{item.title}</h3><p>{item.text}</p><span className="division-card__arrow"><MoveUpRight size={16} /></span></article></Reveal>)}</div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <Reveal><SectionHeading eyebrow="Capabilities" title="A connected set of services." description="Bring the right disciplines together around the needs of the project, from design and engineering through to construction and management." /></Reveal>
          <div className="service-list">{services.slice(0, 6).map((service) => <Link className="service-row" href={`/services/${service.slug}`} key={service.slug}><span className="service-row__num">{service.number}</span><h3>{service.title}</h3><p>{service.summary}</p><span className="service-row__icon"><ArrowUpRight size={17} /></span></Link>)}</div>
          <div style={{ marginTop: 27 }}><Link href="/services" className="text-link">View all capabilities <ArrowUpRight size={15} /></Link></div>
        </div>
      </section>

      <section className="section section--mist">
        <div className="section-inner">
          <Reveal><SectionHeading eyebrow="Project studies" title="Ideas, clearly labeled." description="A small set of illustrative concepts shows how ORAX’s project portfolio can be organized. Each entry is a study, not completed ORAX work." /></Reveal>
          <div className="project-grid">{conceptProjects.map((project, index) => <Reveal key={project.slug} delay={index * .05}><ProjectCard project={project} /></Reveal>)}</div>
          <div className="project-disclaimer"><strong>Illustrative only.</strong> These concept examples do not represent completed ORAX projects, client commissions or contracts.</div>
          <div style={{ marginTop: 27 }}><Link href="/projects" className="text-link">Explore the portfolio <ArrowUpRight size={15} /></Link></div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner feature-band">
          <Reveal className="feature-band__art" ariaLabel="Abstract architectural material study"><span aria-hidden="true" /></Reveal>
          <Reveal className="feature-band__copy"><p className="eyebrow"><span className="eyebrow-mark" />Quality · safety · responsibility</p><h2>Built with care for what comes next.</h2><p>Good project decisions account for more than the day of handover. ORAX’s stated approach brings quality management, safety philosophy, environmental responsibility and innovation into the project conversation.</p><div className="feature-points"><div className="feature-point"><span>01</span>Plan for quality from the outset</div><div className="feature-point"><span>02</span>Keep safety in the design conversation</div><div className="feature-point"><span>03</span>Consider long-term environmental impact</div></div><Link href="/sustainability" className="text-link">Our sustainability approach <ArrowUpRight size={15} /></Link></Reveal>
        </div>
      </section>

      <section className="section section--compact">
        <div className="section-inner cta-panel"><h2>Have a project in mind?<br />Let’s start with the brief.</h2><div><p>Share the opportunity, scope or challenge. ORAX can begin with a conversation about the right next step.</p><Link href="/contact?type=project" className="button button--lime">Discuss a project <ArrowUpRight size={16} /></Link></div></div>
      </section>
    </>
  );
}
