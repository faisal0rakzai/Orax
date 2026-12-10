import type { Metadata } from "next";

export const SITE_ORIGIN = (process.env.NEXT_PUBLIC_SITE_URL || "https://orax.properties").replace(/\/$/, "");
export const SITE_NAME = "ORAX";
export const DEFAULT_DESCRIPTION = "ORAX brings together construction, property development, engineering, design and infrastructure through a forward-looking approach to the built environment.";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const canonical = path === "/" ? SITE_ORIGIN : `${SITE_ORIGIN}${path}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      images: [{ url: `${SITE_ORIGIN}/opengraph-image`, width: 1200, height: 630, alt: "ORAX — Building the future" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_ORIGIN}/opengraph-image`],
    },
  };
}
