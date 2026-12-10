import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const footerLinks = [
  { label: "About ORAX", href: "/about" },
  { label: "Capabilities", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Public sector", href: "/government" },
  { label: "Private development", href: "/private-development" },
  { label: "Engineering & design", href: "/engineering-design" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Careers", href: "/careers" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-prompt">
          <p className="eyebrow"><span className="eyebrow-mark" />The next project starts with a conversation</p>
          <h2>Let’s make the brief<br /><em>buildable.</em></h2>
          <Link href="/contact" className="button button--lime">Start a conversation <ArrowUpRight size={17} /></Link>
        </div>
        <div className="footer-links">
          <p className="footer-label">Explore</p>
          <div className="footer-link-grid">{footerLinks.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}</div>
        </div>
        <div className="footer-contact">
          <p className="footer-label">Contact</p>
          <p className="placeholder-copy">Verified contact details to be supplied by ORAX.</p>
          <Link href="/contact" className="footer-inline-link">Use the inquiry form <ArrowUpRight size={14} /></Link>
          <p className="footer-label footer-label--social">Social</p>
          <p className="placeholder-copy">Official social links to be supplied.</p>
        </div>
      </div>
      <div className="footer-bottom">
        <Link href="/" className="wordmark wordmark--footer"><span>ORAX</span><i aria-hidden="true" /></Link>
        <p>Building the future. Engineering possibilities.</p>
        <p>© {new Date().getFullYear()} ORAX. All rights reserved.</p>
      </div>
    </footer>
  );
}
