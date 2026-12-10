import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <section className="not-found">
      <div><p className="eyebrow" style={{ justifyContent: "center" }}><span className="eyebrow-mark" />404 / Page not found</p><h1>This route isn’t here.</h1><p>The page may have moved or the address may be incorrect. Return to the ORAX home page or explore the capabilities and concept portfolio.</p><div className="hero-actions" style={{ justifyContent: "center" }}><Link href="/" className="button button--dark">Go to home <ArrowUpRight size={16} /></Link><Link href="/services" className="button button--outline">View services <ArrowUpRight size={16} /></Link></div></div>
    </section>
  );
}
