"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation } from "@/data/site-content";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="wordmark" aria-label="ORAX home" onClick={() => setOpen(false)}>
          <span>ORAX</span><i aria-hidden="true" />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className={`nav-link${pathname === item.href || pathname.startsWith(`${item.href}/`) ? " is-active" : ""}`}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/contact?type=project" className="header-cta">Discuss a project <ArrowUpRight size={15} /></Link>
        <button className="menu-toggle" type="button" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      <div id="mobile-navigation" className={`mobile-nav${open ? " is-open" : ""}`} aria-hidden={!open}>
        <nav aria-label="Mobile navigation">
          {navigation.map((item, index) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} style={{ transitionDelay: `${index * 24}ms` }}>
              <span>{item.label}</span><ArrowUpRight size={16} />
            </Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="mobile-nav__contact">Contact ORAX <ArrowUpRight size={16} /></Link>
        </nav>
      </div>
    </header>
  );
}
