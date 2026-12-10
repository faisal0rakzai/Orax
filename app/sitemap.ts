import type { MetadataRoute } from "next";
import { conceptProjects, services } from "@/data/site-content";
import { SITE_ORIGIN } from "@/lib/metadata";

const pages = ["/", "/about", "/services", "/projects", "/government", "/private-development", "/engineering-design", "/sustainability", "/careers", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = pages.map((path) => ({ url: `${SITE_ORIGIN}${path}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: path === "/" ? 1 : 0.7 }));
  const serviceEntries = services.map((service) => ({ url: `${SITE_ORIGIN}/services/${service.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 }));
  const projectEntries = conceptProjects.map((project) => ({ url: `${SITE_ORIGIN}/projects/${project.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.5 }));
  return [...staticEntries, ...serviceEntries, ...projectEntries];
}
