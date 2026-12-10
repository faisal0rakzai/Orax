import { PageHero } from "@/components/page-hero";
import { ServiceCard } from "@/components/service-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { services } from "@/data/site-content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Services", "Explore ORAX services across construction, development, real estate, infrastructure, engineering, architecture and project management.", "/services");

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Capabilities" title="The right disciplines, brought together." description="Explore the services ORAX identifies across construction, property development, engineering, design, infrastructure and project management." crumbs={[{ label: "Services" }]} primaryHref="/contact?type=project" primaryLabel="Discuss a project" />
      <section className="section"><div className="section-inner"><Reveal><SectionHeading eyebrow="Nine connected capabilities" title="From brief to built environment." description="Individual scopes can be combined around the requirements of a project. Each capability page outlines a working approach and a direct route to an inquiry." /></Reveal><div className="service-card-grid">{services.map((service, index) => <Reveal key={service.slug} delay={(index % 3) * .04}><ServiceCard service={service} /></Reveal>)}</div></div></section>
    </>
  );
}
