import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/data/site-content";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link href={`/services/${service.slug}`} className="service-card">
      <div className="service-card__top"><span>{service.eyebrow}</span><span>ORAX</span></div>
      <h3>{service.title}</h3>
      <p>{service.summary}</p>
      <span className="service-card__link">Explore service <ArrowUpRight size={14} /></span>
    </Link>
  );
}
