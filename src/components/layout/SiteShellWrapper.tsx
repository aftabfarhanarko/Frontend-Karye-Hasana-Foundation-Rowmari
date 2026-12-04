"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { MainHeader } from "@/components/layout/MainHeader";
import { MainFooter } from "@/components/layout/MainFooter";
import { BackToTop } from "@/components/ui/BackToTop";

export function SiteShellWrapper({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isDashboard = pathname?.startsWith("/dashboard") || pathname === "/login";

  if (isDashboard) {
    return <>{children}</>;
  }

  return (
    <>
      <MainHeader />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <MainFooter />
      <BackToTop />
    </>
  );
}
