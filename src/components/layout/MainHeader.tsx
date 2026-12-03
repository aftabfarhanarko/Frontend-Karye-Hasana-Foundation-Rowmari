"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { HeartHandshake } from "lucide-react";
import { PRIMARY_NAV_ITEMS, SITE_BRAND } from "@/constants/site";
import { Button } from "@/components/ui/Button";
import { MobileNavigation } from "./MobileNavigation";
import { cn } from "@/lib/utils/cn";

export function MainHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#dce5df]/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[74px] sm:px-6 lg:px-8">
        {/* Foundation Brand Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-[#078747]"
          aria-label={`${SITE_BRAND.fullNameBn} — হোমপেজ`}
        >
          <Image
            src="/images/rjf-logo.svg"
            alt={SITE_BRAND.fullNameBn}
            width={185}
            height={48}
            unoptimized
            className="h-10 w-auto sm:h-12"
            loading="eager"
          />
        </Link>

        {/* Desktop Primary Navigation */}
        <nav aria-label="প্রধান নেভিগেশন" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "relative inline-flex min-h-[42px] items-center rounded-lg px-3.5 py-2 text-[15px] font-semibold whitespace-nowrap transition-colors",
                      isActive
                        ? "bg-[#078747]/10 text-[#064B36]"
                        : "text-[#202923] hover:bg-[#F8FAF8] hover:text-[#078747]",
                    )}
                  >
                    {item.label}
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3.5 bottom-1 h-0.5 rounded-full bg-[#078747]"
                      />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Action CTA + Mobile Drawer Trigger */}
        <div className="flex items-center gap-2.5">
          <Button asChild variant="primary" size="sm" className="px-3.5 sm:px-5">
            <Link href="/donate">
              <HeartHandshake className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>অনুদান দিন</span>
            </Link>
          </Button>
          <MobileNavigation open={mobileOpen} onOpenChange={setMobileOpen} />
        </div>
      </div>
    </header>
  );
}
