import Link from "next/link";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
import { HomeHero } from "@/components/home-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { services } from "@/data/site-content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Building beyond the ordinary. | ORAX", "Engineering the future of construction, property development and global infrastructure.", "/");

const pillars = [
  ["01", "BUILDERS & DEVELOPERS", "From first brief to final handover, we align ambition with a clear path to delivery."],
  ["02", "REAL ESTATE DEVELOPMENT", "Places with a point of view: considered, contextual and designed for enduring value."],
  ["03", "GLOBAL INFRASTRUCTURE", "The systems, connections and civic gestures that make tomorrow’s cities possible."],
  ["04", "ENGINEERING & DESIGN", "Technical intelligence that turns a bold idea into a buildable, beautiful outcome."],
];

export default function HomePage() {
  return <>
    <HomeHero />
    <main id="experience">
      <section className="section section--void intro-immersive">
        <div className="section-inner intro-immersive__grid">
          <Reveal><p className="eyebrow eyebrow--light"><span className="eyebrow-mark" />ORAX immersive introduction</p><p className="intro-immersive__number">01<span>/07</span></p></Reveal>
          <Reveal delay={.12}><h2>We build the places<br /><em>that move the world.</em></h2><p className="body-copy body-copy--light">ORAX brings construction, property development, engineering, design and infrastructure into one connected conversation. Not just to imagine what comes next, but to make it real.</p><Link href="/about" className="text-link text-link--light">Discover the ORAX approach <ArrowUpRight size={15} /></Link></Reveal>
        </div>
      </section>

      <section className="section section--mist" id="capabilities">
        <div className="section-inner"><Reveal><SectionHeading eyebrow="The connected advantage" title="One direction. Every discipline." description="The strongest environments happen when the creative, technical and commercial decisions move together." /></Reveal><div className="pillar-grid">{pillars.map(([number, title, text], index) => <Reveal key={number} delay={index * .06}><article className="pillar-card"><span>{number} / ORAX</span><h3>{title}</h3><p>{text}</p><MoveUpRight size={18} /></article></Reveal>)}</div></div>
      </section>

      <section className="section section--emerald capability-marquee"><div className="section-inner capability-marquee__inner"><Reveal><p className="eyebrow eyebrow--light"><span className="eyebrow-mark" />Selected capabilities</p><h2>Designed to connect<br /><em>ambition with impact.</em></h2></Reveal><div className="capability-list">{services.slice(0, 6).map((service, index) => <Link href={`/services/${service.slug}`} className="capability-item" key={service.slug}><span>{String(index + 1).padStart(2, "0")}</span><strong>{service.title}</strong><ArrowUpRight size={18} /></Link>)}</div></div></section>

      <section className="section section--void systems-section"><div className="section-inner systems-section__grid"><Reveal><div className="systems-visual"><div className="systems-visual__ring" /><div className="systems-visual__core">ORAX<br /><span>SYSTEM 01</span></div><span className="systems-visual__label">LIVE / BUILDING SYSTEMS</span></div></Reveal><Reveal delay={.12}><p className="eyebrow eyebrow--light"><span className="eyebrow-mark" />The future, engineered</p><h2>Built with care for <em>what comes next.</em></h2><p className="body-copy body-copy--light">Good project decisions account for more than the day of handover. We bring quality, safety, responsibility and innovation into the project conversation from the outset.</p><div className="systems-points"><span>01 / PLAN FOR QUALITY</span><span>02 / DESIGN FOR LIFE</span><span>03 / BUILD FOR TOMORROW</span></div></Reveal></div></section>

      <section className="section section--lime final-cta"><div className="section-inner final-cta__inner"><p className="eyebrow"><span className="eyebrow-mark" />Your next move</p><h2>Let&apos;s make the brief<br /><em>buildable.</em></h2><Link href="/contact?type=project" className="button button--dark">Start a project <ArrowUpRight size={16} /></Link></div></section>
    </main>
  </>;
}
