"use client";

import "./prototype-home.css";

import { useState } from "react";
import dynamic from "next/dynamic";

const SpatialWorld = dynamic(() => import("@/components/spatial-world"), {
  ssr: false,
  loading: () => (
    <div className="spatial-world-load" aria-label="Preparing interactive scene">
      <img src="/manus-storage/public/async-images/WrilNeOuchXhM57r0uxSZb/image-1.webp" alt="Illustrative ORAX development concept with towers, landscaped space and infrastructure." />
      <span><i />PREPARING THE SPATIAL WORLD</span>
    </div>
  ),
});

const disciplines = [
  { key: "DEVELOP", label: "DEVELOP", detail: "Places shaped around lasting value — from early vision to a connected, considered development." },
  { key: "ENGINEER", label: "ENGINEER", detail: "Design intelligence and technical thinking, aligned early so ambition is buildable." },
  { key: "BUILD", label: "BUILD", detail: "Coordinated delivery for environments that work beautifully and endure." },
] as const;

export default function Home() {
  const [active, setActive] = useState<string | null>(null);
  const [showGuide, setShowGuide] = useState(false);

  const jumpToWorld = () => document.getElementById("spatial-world")?.scrollIntoView({ behavior: "smooth", block: "center" });

  return (
    <div id="top" className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="ORAX home">
          <img src="/brand/orax-logo.png" alt="ORAX" />
          <span className="brand-divider" />
          <span className="brand-caption">BUILT<br />ENVIRONMENTS</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#spatial-world">The world</a>
          <a href="#disciplines">Disciplines</a>
          <button className="nav-note" onClick={() => setShowGuide((value) => !value)} aria-expanded={showGuide}>How it works <span aria-hidden="true">↗</span></button>
        </nav>
        <a className="header-cta" href="/contact?type=project">Start a project <span aria-hidden="true">↗</span></a>
        <button className="mobile-note" onClick={() => setShowGuide((value) => !value)} aria-label="Open technical explanation" aria-expanded={showGuide}>i</button>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-rule" />ORAX <span className="eyebrow-slash">/</span> BUILT ENVIRONMENTS</div>
          <h1 id="hero-title">THE FUTURE<br />TAKES <em>FORM.</em></h1>
          <p className="hero-description">We develop, engineer and build the places and infrastructure that move the world forward.</p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={jumpToWorld}>EXPLORE ORAX <span aria-hidden="true">↗</span></button>
            <a className="button button-secondary" href="/contact?type=project">START A PROJECT <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero-footnote"><span className="status-dot" />ILLUSTRATIVE ARCHITECTURAL CONCEPT <span className="footnote-index">01 — 03</span></div>
        </div>

        <div className="world-column" id="spatial-world">
          <div className="world-topline"><span>ORAX / SPATIAL WORLD</span><span>AN INTERACTIVE CONCEPT</span></div>
          <div className="world-frame">
            <SpatialWorld onSelectAction={setActive} active={active} />
            <div className="scene-corner scene-corner-tl" aria-hidden="true" />
            <div className="scene-corner scene-corner-br" aria-hidden="true" />
            <div className="scene-caption"><span>01</span><span>A connected built environment</span></div>
          </div>
          <div className="world-controls" aria-label="Scene interactions">
            <span className="drag-cue"><span className="drag-icon" aria-hidden="true">↔</span> DRAG TO EXPLORE</span>
            <span className="control-divider" />
            <span className="scroll-cue">SCROLL TO MOVE <span aria-hidden="true">⌄</span></span>
          </div>
        </div>

        <div className="side-index" aria-hidden="true"><span>01</span><span className="index-line" /><span>03</span></div>
      </section>

      <section className="discipline-strip" id="disciplines" aria-label="ORAX disciplines">
        <div className="discipline-heading"><span>ONE WORLD.</span><span>THREE DISCIPLINES.</span></div>
        <div className="discipline-list">
          {disciplines.map((item, i) => (
            <button key={item.key} className={`discipline ${active === item.key ? "is-active" : ""}`} onClick={() => setActive(active === item.key ? null : item.key)} aria-pressed={active === item.key}>
              <span className="discipline-number">0{i + 1}</span>
              <span className="discipline-name">{item.label}</span>
              <span className="discipline-arrow" aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
      </section>

      {active && (
        <aside className="detail-panel" aria-live="polite" aria-label={`${active.toLowerCase()} details`}>
          <div className="detail-top"><span>ORAX / {active}</span><button onClick={() => setActive(null)} aria-label="Close discipline detail">×</button></div>
          <p>{disciplines.find((item) => item.key === active)?.detail}</p>
        </aside>
      )}

      {showGuide && (
        <aside className="guide-panel" aria-label="Technical explanation">
          <div className="guide-head"><span>DESIGN REVIEW / TECHNICAL NOTE</span><button onClick={() => setShowGuide(false)} aria-label="Close technical explanation">×</button></div>
          <h2>A world you can move through.</h2>
          <p>The scene is built from real-time Three.js geometry: individually composed building masses, glazed floor bands, podiums, roads, planted courts and landscape. OrbitControls adds damped drag and scroll exploration; the opening camera move respects reduced-motion preferences.</p>
          <p>Three named markers connect the 3D world to accessible HTML controls. Rendering resolution is capped and adjusted for device capability. If WebGL cannot start or frame rate remains low, a bespoke static architectural concept image takes over.</p>
          <div className="guide-meta"><span>SCENE: THREE.JS / WEBGL</span><span>STATUS: CONCEPT ONLY</span></div>
        </aside>
      )}

      <footer className="site-footer"><span>ORAX <span className="footer-dot">/</span> BUILT ENVIRONMENTS</span><span>DESIGNED FOR WHAT COMES NEXT.</span><button onClick={() => setShowGuide(true)}>Prototype notes <span aria-hidden="true">↗</span></button></footer>
    </div>
  );
}
