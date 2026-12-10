import { PageHero } from "@/components/page-hero";
import { ProjectFilter } from "@/components/project-filter";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { conceptProjects } from "@/data/site-content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Projects and concept studies", "Browse ORAX's illustrative portfolio architecture. These concept projects are not completed ORAX work.", "/projects");

export default function ProjectsPage() {
  return (
    <>
      <PageHero eyebrow="Project portfolio" title="Ideas shown with context." description="Explore a sample portfolio structure for residential, infrastructure and commercial work. The examples shown are illustrative concepts, not completed ORAX projects." crumbs={[{ label: "Projects" }]} />
      <section className="section"><div className="section-inner"><Reveal><SectionHeading eyebrow="Illustrative concept studies" title="A portfolio ready for real project records." description="Each concept has a category, image, project fields and explicit status. Verified ORAX work can replace these examples when approved project records are available." /></Reveal><ProjectFilter projects={conceptProjects} /></div></section>
    </>
  );
}
