import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  crumbs?: { label: string; href?: string }[];
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export function PageHero({ eyebrow, title, description, crumbs = [], primaryHref, primaryLabel, secondaryHref, secondaryLabel }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="page-hero__inner">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link><ChevronRight size={12} />
          {crumbs.map((crumb, index) => (
            <span key={`${crumb.label}-${index}`} className="breadcrumb__item">
              {crumb.href ? <Link href={crumb.href}>{crumb.label}</Link> : <span aria-current="page">{crumb.label}</span>}
              {index < crumbs.length - 1 ? <ChevronRight size={12} /> : null}
            </span>
          ))}
        </nav>
        <p className="eyebrow"><span className="eyebrow-mark" />{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-hero__description">{description}</p>
        {(primaryHref && primaryLabel) || (secondaryHref && secondaryLabel) ? (
          <div className="page-hero__actions">
            {primaryHref && primaryLabel ? <Link href={primaryHref} className="button button--dark">{primaryLabel} <ArrowUpRight size={16} /></Link> : null}
            {secondaryHref && secondaryLabel ? <Link href={secondaryHref} className="button button--outline">{secondaryLabel} <ArrowUpRight size={16} /></Link> : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
