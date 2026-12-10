import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { conceptProjects } from "@/data/site-content";
import { pageMetadata } from "@/lib/metadata";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return conceptProjects.map(({ slug }) => ({ slug })); }
export const dynamicParams = false;
export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const project = conceptProjects.find((item) => item.slug === slug);
  if (!project) return pageMetadata("Project not found", "The requested ORAX project page was not found.", `/projects/${slug}`);
  return pageMetadata(`${project.title} — illustrative concept`, project.summary, `/projects/${project.slug}`);
}

export default async function ProjectDetailPage({ params }: Params) {
  const { slug } = await params;
  const project = conceptProjects.find((item) => item.slug === slug);
  if (!project) notFound();
  return (
    <>
      <PageHero eyebrow={`${project.category} / ${project.status}`} title={project.title} description={project.summary} crumbs={[{ label: "Projects", href: "/projects" }, { label: project.title }]} primaryHref="/contact?type=project" primaryLabel="Discuss a project" />
      <section className="section section--compact"><div className="section-inner project-detail-grid"><div><div className="project-detail__image"><Image src={project.image} alt={project.imageAlt} fill priority sizes="(max-width: 760px) 100vw, 70vw" /></div><p className="form-hint" style={{ marginTop: 12 }}>{project.gallery[0]?.caption}</p><div className="project-disclaimer"><strong>Illustrative concept.</strong><span>{project.conceptNote}</span></div></div><aside><dl className="project-facts"><div className="project-fact"><dt>Status</dt><dd>{project.status}</dd></div><div className="project-fact"><dt>Project type</dt><dd>{project.projectType}</dd></div><div className="project-fact"><dt>Location</dt><dd>{project.location}</dd></div><div className="project-fact"><dt>Client</dt><dd>Not applicable — concept example</dd></div><div className="project-fact"><dt>Delivery information</dt><dd>No schedule, contract or completed work is represented.</dd></div></dl><p className="body-copy" style={{ marginTop: 24 }}>{project.conceptNote}</p><Link href="/projects" className="text-link">Back to all concepts <ArrowUpRight size={15} /></Link></aside></div></section>
    </>
  );
}
