"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/project-card";
import type { ConceptProject } from "@/data/site-content";

const filters = ["All", "Residential", "Infrastructure", "Commercial"] as const;

type Filter = (typeof filters)[number];

export function ProjectFilter({ projects }: { projects: ConceptProject[] }) {
  const [active, setActive] = useState<Filter>("All");
  const visible = useMemo(() => active === "All" ? projects : projects.filter((project) => project.category === active), [active, projects]);
  return (
    <div>
      <div className="project-filters" role="group" aria-label="Filter illustrative projects by category">
        {filters.map((filter) => (
          <button key={filter} type="button" className="filter-button" aria-pressed={active === filter} onClick={() => setActive(filter)}>{filter}</button>
        ))}
      </div>
      <div className="project-grid" aria-live="polite">{visible.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
      <p className="project-disclaimer"><strong>Concept portfolio.</strong> The entries shown are illustrative studies, not completed ORAX projects. Project records and status information will be updated when verified material is supplied.</p>
    </div>
  );
}
