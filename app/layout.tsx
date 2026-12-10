import type { Metadata, Viewport } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SiteAnalytics } from "@/components/site-analytics";
import { DEFAULT_DESCRIPTION, SITE_ORIGIN } from "@/lib/metadata";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: { default: "ORAX | Building the Future", template: "%s | ORAX" },
  description: DEFAULT_DESCRIPTION,
  applicationName: "ORAX",
  keywords: ["construction", "infrastructure", "engineering", "architecture", "property development", "project management"],
  openGraph: {
    type: "website",
    siteName: "ORAX",
    title: "ORAX | Building the Future",
    description: DEFAULT_DESCRIPTION,
    url: SITE_ORIGIN,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "ORAX — Building the future" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ORAX | Building the Future",
    description: DEFAULT_DESCRIPTION,
    images: ["/opengraph-image"],
  },
  alternates: { canonical: SITE_ORIGIN },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${SITE_ORIGIN}/#organization`, name: "ORAX", url: SITE_ORIGIN, description: DEFAULT_DESCRIPTION },
    { "@type": "WebSite", "@id": `${SITE_ORIGIN}/#website`, name: "ORAX", url: SITE_ORIGIN, publisher: { "@id": `${SITE_ORIGIN}/#organization` } },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <SiteAnalytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
