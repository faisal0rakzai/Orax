import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { services } from "@/data/site-content";
import { pageMetadata } from "@/lib/metadata";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return services.map(({ slug }) => ({ slug })); }
export const dynamicParams = false;
export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return pageMetadata("Service not found", "The requested ORAX service page was not found.", `/services/${slug}`);
  return pageMetadata(service.title, service.summary, `/services/${service.slug}`);
}

export default async function ServiceDetailPage({ params }: Params) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  return (
    <>
      <PageHero eyebrow={service.eyebrow} title={service.title} description={service.summary} crumbs={[{ label: "Services", href: "/services" }, { label: service.title }]} primaryHref={`/contact?type=project&service=${service.slug}`} primaryLabel="Discuss this service" secondaryHref="/services" secondaryLabel="All services" />
      <section className="section"><div className="section-inner feature-band"><div className="feature-band__copy"><p className="eyebrow"><span className="eyebrow-mark" />How we work</p><h2>{service.title}, shaped around the brief.</h2><p>{service.description}</p><p>Scope and eligibility depend on the specific project, its location and applicable requirements. ORAX can discuss the opportunity and clarify the information needed to define a next step.</p><Link href={`/contact?type=project&service=${service.slug}`} className="text-link">Start an inquiry <ArrowUpRight size={15} /></Link></div><div className="feature-band__art" aria-hidden="true" /></div></section>
      <section className="section section--mist"><div className="section-inner"><Reveal><SectionHeading eyebrow="Areas of focus" title="A clear working scope." description="These capabilities describe the service areas in the supplied ORAX brief. A project scope can be refined to fit its requirements." /></Reveal><div className="service-list">{service.capabilities.map((item, index) => <div className="service-row" key={item}><span className="service-row__num">0{index + 1}</span><h3>{item}</h3><p>Discuss the requirements, interfaces and project context with ORAX.</p><span className="service-row__icon"><Check size={16} /></span></div>)}</div></div></section>
      <section className="section section--compact"><div className="section-inner cta-panel"><h2>Explore how this service fits your project.</h2><div><p>Share the brief and the decisions you need to make. The ORAX team can follow up once email delivery is configured.</p><Link href={`/contact?type=project&service=${service.slug}`} className="button button--lime">Send an inquiry <ArrowUpRight size={16} /></Link></div></div></section>
    </>
  );
}
