import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Private development", "Residential, commercial, mixed-use, industrial and private construction partnership opportunities with ORAX.", "/private-development");
const areas = [
  ["Residential development", "Residential concepts coordinated around site, use, design and delivery requirements."],
  ["Commercial properties", "Commercial development planning shaped by the brief, context and intended operation."],
  ["Luxury homes and villas", "Private residential design and construction planning with attention to spatial quality and material choices."],
  ["Mixed-use development", "A coordinated approach to programmes that bring complementary uses together."],
  ["Industrial facilities", "Technical planning and construction coordination for industrial and operational environments."],
  ["Private construction partnerships", "A clear project scope, aligned responsibilities and open coordination between partners."],
];

export default function PrivateDevelopmentPage() {
  return (
    <>
      <PageHero eyebrow="Private development" title="A project shaped around its purpose." description="Residential, commercial, mixed-use and industrial opportunities can bring development, design, engineering and construction into one coordinated scope." crumbs={[{ label: "Private development" }]} primaryHref="/contact?type=partnership" primaryLabel="Discuss a partnership" />
      <section className="section"><div className="section-inner"><SectionHeading eyebrow="Development scopes" title="From a property brief to a project plan." description="ORAX's private-sector scope covers the development types below. Each opportunity is defined by its own site, requirements, partners and delivery conditions." /><div className="service-card-grid">{areas.map(([title, description], index) => <article className="service-card" key={title}><div className="service-card__top"><span>0{index + 1} / DEVELOPMENT</span><span>ORAX</span></div><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>
      <section className="section section--mist"><div className="section-inner feature-band"><div className="feature-band__copy"><p className="eyebrow"><span className="eyebrow-mark" />Partnership approach</p><h2>Align the brief before the build.</h2><p>Early discussion can clarify intended use, scope boundaries, technical needs, programme assumptions and partner responsibilities. This website does not claim current projects or completed private-sector work.</p><Link href="/contact?type=partnership" className="text-link">Discuss a development opportunity <ArrowUpRight size={15} /></Link></div><div className="feature-band__art" aria-hidden="true" /></div></section>
    </>
  );
}
