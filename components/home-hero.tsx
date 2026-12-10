"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { ScrollParallax } from "@/components/scroll-parallax";

const ArchitectureScene = dynamic(() => import("@/components/architecture-scene").then((module) => module.ArchitectureScene), {
  ssr: false,
  loading: () => <div className="scene-fallback" aria-hidden="true" />,
});

export function HomeHero() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="home-hero" aria-labelledby="home-title">
      <div className="home-hero__inner">
        <div className="home-hero__copy">
          <motion.p className="eyebrow" initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="eyebrow-mark" />Built environment · one coordinated approach
          </motion.p>
          <motion.h1 id="home-title" initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.08 }}>
            <span>BUILDING THE FUTURE.</span><span>ENGINEERING POSSIBILITIES.</span>
          </motion.h1>
          <motion.p className="hero-description" initial={reduceMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.2 }}>
            ORAX brings together construction, property development, engineering, design and infrastructure through a forward-looking approach to the built environment.
          </motion.p>
          <motion.div className="hero-actions" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.28 }}>
            <Link href="/services" className="button button--dark">Explore Our Capabilities <ArrowUpRight size={16} /></Link>
            <Link href="/contact?type=project" className="button button--outline">Discuss a Project <ArrowUpRight size={16} /></Link>
          </motion.div>
          <div className="hero-footnote">Construction / Engineering / Development</div>
        </div>
        <ScrollParallax className="hero-visual">
          <span className="scene-index">01 — A view of what’s possible</span>
          <ArchitectureScene />
          <span className="scene-label">Procedural architecture study · interactive 3D</span>
        </ScrollParallax>
      </div>
      <a href="#intro" className="hero-scroll" aria-label="Scroll to introduction"><span>Scroll to explore</span><ArrowDownRight size={16} /></a>
    </section>
  );
}
