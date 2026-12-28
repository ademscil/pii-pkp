"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ScrollChoreography } from "@/components/motion/scroll-choreography";
import type { CmsDataMap } from "@/lib/cms-schema";

interface SiteChromeProps {
  site: CmsDataMap["site"];
  navigation: CmsDataMap["navigation"];
  children: React.ReactNode;
}

export function SiteChrome({ site, navigation, children }: SiteChromeProps) {
  const pathname = usePathname();
  const isWorkspaceRoute =
    pathname.startsWith("/admin") || pathname.startsWith("/login");

  if (isWorkspaceRoute) {
    return <>{children}</>;
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-folio focus:bg-copper-fill focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-copper-on-fill"
      >
        {site.skipToContentLabel}
      </a>
      <Header site={site} navigation={navigation} />
      <ScrollChoreography />
      <main
        id="main-content"
        tabIndex={-1}
        className="flex flex-1 flex-col pt-[var(--header-height)] outline-none"
      >
        {children}
      </main>
      <Footer site={site} navigation={navigation} />
    </>
  );
}
