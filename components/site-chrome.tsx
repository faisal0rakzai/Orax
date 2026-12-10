"use client";

import { usePathname } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const standaloneHome = usePathname() === "/";
  return (
    <>
      {!standaloneHome && <SiteHeader />}
      <main id="main-content">{children}</main>
      {!standaloneHome && <SiteFooter />}
    </>
  );
}
