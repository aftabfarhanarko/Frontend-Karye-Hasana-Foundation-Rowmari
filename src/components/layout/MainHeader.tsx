"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { HeartHandshake, LogIn, UserPlus } from "lucide-react";
import { PRIMARY_NAV_ITEMS, SITE_BRAND } from "@/constants/site";
import { useUiStore } from "@/store/use-ui-store";
import { Button } from "@/components/ui/Button";
import { MobileNavigation } from "./MobileNavigation";
import { cn } from "@/lib/utils/cn";

export function MainHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const mobileOpen = useUiStore((s) => s.mobileNavOpen);
  const setMobileOpen = useUiStore((s) => s.setMobileNavOpen);

  return (
    <header
      className={cn(
        "z-40 w-full",
        isHome
          ? "pointer-events-none fixed inset-x-0 top-3 px-3 sm:top-5 sm:px-6 lg:px-8"
          : "sticky top-0 border-b border-[#E8EAE5] bg-white/98 shadow-xs backdrop-blur-md",
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-3",
          isHome
            ? "pointer-events-auto h-16 rounded-xl border border-[#E8EAE5]/90 bg-white/95 px-4 shadow-lg backdrop-blur-md sm:h-[74px] sm:px-6"
            : "h-16 px-4 sm:h-[76px] sm:px-6 lg:px-8",
        )}
      >
        {/* Official Foundation Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-[#008046]"
          aria-label={`${SITE_BRAND.fullNameBn} — হোমপেজ`}
        >
          <Image
            src="/images/logo.png"
            alt={SITE_BRAND.fullNameBn}
            width={666}
            height={375}
            className="h-11 w-auto sm:h-13"
            loading="eager"
          />
        </Link>

        {/* Desktop Primary Navigation */}
        <nav aria-label="প্রধান নেভিগেশন" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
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
                      "relative inline-flex min-h-[42px] items-center rounded-md px-3.5 py-2 text-[15px] font-semibold whitespace-nowrap transition-colors",
                        isActive
                          ? "bg-[#009B55]/10 text-[#008046]"
                          : "text-[#334155] hover:bg-[#FAFAF7] hover:text-[#009B55]",
                      )}
                    >
                      {item.label}
                      {isActive ? (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-3.5 bottom-1 h-0.5 rounded-full bg-[#009B55]"
                        />
                      ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Primary Green + Secondary Burgundy Action CTAs */}
        <div className="flex items-center gap-2">
          <Button asChild variant="outlineSecondary" size="sm" className="hidden xl:inline-flex">
            <Link href="/login">
              <LogIn className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>লগইন</span>
            </Link>
          </Button>
          <Button asChild variant="outlineSecondary" size="sm" className="hidden sm:inline-flex">
            <Link href="/donors">
              <UserPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>দাতা সদস্য</span>
            </Link>
          </Button>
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
