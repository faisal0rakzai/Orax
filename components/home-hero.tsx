"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

const ArchitectureScene = dynamic(() => import("@/components/architecture-scene").then((module) => module.ArchitectureScene), { ssr: false, loading: () => <div className="scene-fallback" aria-hidden="true" /> });

export function HomeHero() {
  const reduceMotion = useReducedMotion();
  const reveal = (delay: number) => reduceMotion ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: .65, delay } };
  return <section className="home-hero" aria-labelledby="home-title">
    <div className="home-hero__inner">
      <div className="home-hero__copy">
        <motion.p className="eyebrow" {...reveal(.12)}><span className="eyebrow-mark" />Real estate · construction · infrastructure</motion.p>
        <motion.h1 id="home-title" {...reveal(.2)}><span>BUILDING THE FUTURE.</span><span>DEVELOPING <em>POSSIBILITIES.</em></span></motion.h1>
        <motion.p className="hero-description" {...reveal(.34)}>Construction, property development, engineering and infrastructure solutions with a forward-looking global vision.</motion.p>
        <motion.div className="hero-actions" {...reveal(.46)}><Link href="#capabilities" className="button button--dark">Explore our capabilities <ArrowUpRight size={16} /></Link><Link href="/contact?type=project" className="button button--outline">Start a project <ArrowUpRight size={16} /></Link></motion.div>
        <motion.div className="hero-footnote" {...reveal(.58)}>A global vision for the built environment</motion.div>
      </div>
      <div className="hero-visual hero-visual--architectural"><span className="scene-index">01 — Architectural visualization</span><ArchitectureScene /><span className="scene-label">ORAX / Built for what comes next</span></div>
    </div>
    <a href="#about" className="hero-scroll" aria-label="Scroll to about ORAX"><span>Scroll to explore</span><ArrowDownRight size={16} /></a>
  </section>;
}
