"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";

const ArchitectureScene = dynamic(() => import("@/components/architecture-scene").then((module) => module.ArchitectureScene), {
  ssr: false,
  loading: () => <div className="scene-fallback" aria-hidden="true" />,
});

export function HomeHero() {
  const reduceMotion = useReducedMotion();
  const reveal = (delay: number) => reduceMotion ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay } };

  return (
    <section className="home-hero" aria-labelledby="home-title">
      <div className="home-hero__noise" aria-hidden="true" />
      <div className="home-hero__grid" aria-hidden="true" />
      <div className="home-hero__orb home-hero__orb--one" aria-hidden="true" />
      <div className="home-hero__orb home-hero__orb--two" aria-hidden="true" />
      <div className="home-hero__topline"><span>ORAX / 001</span><span className="live-dot"><i /> LIVE ENVIRONMENT</span><span>25° 14&apos; 08&quot; N — 55° 18&apos; 42&quot; E</span></div>
      <div className="home-hero__inner">
        <div className="home-hero__copy">
          <motion.p className="eyebrow eyebrow--light" {...reveal(0.15)}><span className="eyebrow-mark" />The architecture of possibility</motion.p>
          <motion.h1 id="home-title" {...reveal(0.24)}><span>BUILDING</span><span>BEYOND</span><span className="hero-title-accent">THE ORDINARY.</span></motion.h1>
          <motion.p className="hero-description hero-description--light" {...reveal(0.38)}>Engineering the future of construction, property development and global infrastructure.</motion.p>
          <motion.div className="hero-actions" {...reveal(0.5)}>
            <Link href="#experience" className="button button--lime">Explore the ORAX experience <ArrowUpRight size={16} /></Link>
            <Link href="/contact?type=project" className="button button--glass">Start a project <ArrowUpRight size={16} /></Link>
          </motion.div>
          <motion.div className="hero-footnote hero-footnote--light" {...reveal(0.62)}><span>Construction</span><span>Development</span><span>Infrastructure</span></motion.div>
        </div>
        <div className="hero-visual hero-visual--immersive">
          <div className="scene-hud scene-hud--top"><Sparkles size={13} /> REAL-TIME / SYSTEM 01</div>
          <ArchitectureScene />
          <div className="scene-hud scene-hud--bottom"><span>INTERACTIVE ARCHITECTURAL STUDY</span><strong>SCROLL TO ENTER <ArrowDownRight size={14} /></strong></div>
        </div>
      </div>
      <a href="#experience" className="hero-scroll hero-scroll--light" aria-label="Scroll to experience"><span>Enter the environment</span><ArrowDownRight size={16} /></a>
    </section>
  );
}
