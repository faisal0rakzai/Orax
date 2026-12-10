import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ConceptProject } from "@/data/site-content";

export function ProjectCard({ project }: { project: ConceptProject }) {
  return (
    <article className="project-card">
      <Link href={`/projects/${project.slug}`} aria-label={`View ${project.title} illustrative concept`}>
        <div className="project-card__image">
          <Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw" />
          <span className="project-card__tag">Illustrative concept</span>
        </div>
      </Link>
      <div className="project-card__body">
        <div className="project-card__meta"><span>{project.category}</span><span>Concept study</span></div>
        <h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3>
        <p>{project.summary}</p>
        <Link href={`/projects/${project.slug}`} className="service-card__link">View concept <ArrowUpRight size={14} /></Link>
      </div>
    </article>
  );
}
