import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Engineering & design", "Architecture, civil and structural engineering, interiors, landscape, technical planning and construction documentation.", "/engineering-design");
const disciplines = [
  ["Architectural design", "Concept design, spatial planning and design development aligned with the project brief."],
  ["Civil and structural engineering", "Engineering coordination that considers site conditions, structural intent and constructability."],
  ["Interior design", "Interior concepts shaped by function, circulation, material and the character of the wider project."],
  ["Landscape design", "Landscape planning that connects movement, planting, public use and the built setting."],
  ["Technical planning", "Technical decisions coordinated across disciplines so that requirements remain visible."],
  ["Construction documentation", "Documentation organized to communicate design intent, interfaces and scope for delivery."],
];

export default function EngineeringDesignPage() {
  return (
    <>
      <PageHero eyebrow="Engineering & design" title="Design intent, engineered to work." description="Architecture, engineering and technical planning can move together from early design to coordinated construction documentation." crumbs={[{ label: "Engineering & design" }]} primaryHref="/contact?type=project" primaryLabel="Discuss a brief" />
      <section className="section"><div className="section-inner"><SectionHeading eyebrow="Disciplines" title="A clear path from idea to detail." description="Each discipline contributes a different view of the project. Coordination makes the interfaces between them easier to understand." /><div className="service-card-grid">{disciplines.map(([title, description], index) => <article className="service-card" key={title}><div className="service-card__top"><span>0{index + 1} / DESIGN</span><span>ORAX</span></div><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>
      <section className="section section--mist"><div className="section-inner cta-panel"><h2>Bring the technical brief into focus.</h2><div><p>Share the project stage, required disciplines and decisions ahead. ORAX can discuss a coordinated scope.</p><Link href="/contact?type=project" className="button button--lime">Start an inquiry <ArrowUpRight size={16} /></Link></div></div></section>
    </>
  );
}
