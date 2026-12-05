"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, HeartHandshake, LogIn, UserPlus } from "lucide-react";
import { MORE_NAV_ITEMS, PRIMARY_NAV_ITEMS, SITE_BRAND } from "@/constants/site";
import { useUiStore } from "@/store/use-ui-store";
import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { getAdminAvatarUrl, useOptionalAdminSession } from "@/hooks/useOptionalAdminSession";
import { MobileNavigation } from "./MobileNavigation";
import { cn } from "@/lib/utils/cn";

export function MainHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const mobileOpen = useUiStore((s) => s.mobileNavOpen);
  const setMobileOpen = useUiStore((s) => s.setMobileNavOpen);
  const [moreOpen, setMoreOpen] = useState(false);
  const { admin } = useOptionalAdminSession();
  const avatarSrc = getAdminAvatarUrl(admin);

  const isMoreActive = MORE_NAV_ITEMS.some(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`),
  );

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
            ? "pointer-events-auto h-[70px] rounded-xl border border-[#E8EAE5]/90 bg-white/95 px-4 shadow-lg backdrop-blur-md sm:h-[82px] sm:px-6"
            : "h-[70px] px-4 sm:h-[82px] sm:px-6 lg:px-8",
        )}
      >
        {/* Official Foundation Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center rounded-lg focus-visible:outline-2 focus-visible:outline-[#008046]"
          aria-label={`${SITE_BRAND.fullNameBn} — হোমপেজ`}
        >
          <Image
            src="/images/logo.png"
            alt={SITE_BRAND.fullNameBn}
            width={666}
            height={375}
            className="h-11 w-auto sm:h-[60px] lg:h-[72px]"
            loading="eager"
          />
        </Link>

        {/* Desktop Primary Navigation: 5 Main Links + Hoverable 'আরও' Dropdown */}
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
                      "relative inline-flex min-h-[42px] items-center rounded-md px-2.5 py-2 text-[14px] font-semibold whitespace-nowrap transition-colors xl:px-3.5 xl:text-[15px]",
                      isActive
                        ? "bg-[#009B55]/10 text-[#008046]"
                        : "text-[#334155] hover:bg-[#FAFAF7] hover:text-[#009B55]",
                    )}
                  >
                    {item.label}
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-2.5 bottom-1 h-0.5 rounded-full bg-[#009B55] xl:inset-x-3.5"
                      />
                    ) : null}
                  </Link>
                </li>
              );
            })}

            {/* Hover Dropdown for Remaining Public Routes */}
            <li
              className="relative"
              onMouseEnter={() => setMoreOpen(true)}
              onMouseLeave={() => setMoreOpen(false)}
            >
              <button
                type="button"
                aria-expanded={moreOpen}
                aria-haspopup="menu"
                onClick={() => setMoreOpen((prev) => !prev)}
                className={cn(
                  "relative inline-flex min-h-[42px] cursor-pointer items-center gap-1 rounded-md px-2.5 py-2 text-[14px] font-semibold whitespace-nowrap transition-colors xl:px-3.5 xl:text-[15px]",
                  isMoreActive || moreOpen
                    ? "bg-[#009B55]/10 text-[#008046]"
                    : "text-[#334155] hover:bg-[#FAFAF7] hover:text-[#009B55]",
                )}
              >
                <span>আরও</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 shrink-0 transition-transform duration-200",
                    moreOpen && "rotate-180",
                  )}
                  aria-hidden="true"
                />
                {isMoreActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2.5 bottom-1 h-0.5 rounded-full bg-[#009B55] xl:inset-x-3.5"
                  />
                ) : null}
              </button>

              {/* Dropdown Panel (with pt-2 hover bridge) */}
              <div
                role="menu"
                aria-label="অন্যান্য পেজসমূহ"
                className={cn(
                  "absolute top-full left-0 z-50 w-56 pt-2 transition-all duration-150",
                  moreOpen
                    ? "pointer-events-auto translate-y-0 opacity-100"
                    : "pointer-events-none -translate-y-1 opacity-0",
                )}
              >
                <div className="overflow-hidden rounded-xl border border-[#E8EAE5] bg-white p-1.5 shadow-xl">
                  {MORE_NAV_ITEMS.map((subItem) => {
                    const isSubActive =
                      pathname === subItem.href || pathname.startsWith(`${subItem.href}/`);
                    return (
                      <Link
                        key={subItem.href}
                        href={subItem.href}
                        role="menuitem"
                        aria-current={isSubActive ? "page" : undefined}
                        onClick={() => setMoreOpen(false)}
                        className={cn(
                          "flex min-h-[40px] items-center rounded-lg px-3 py-2 text-[14px] font-semibold transition-colors",
                          isSubActive
                            ? "bg-[#009B55]/10 text-[#008046]"
                            : "text-[#334155] hover:bg-[#FAFAF7] hover:text-[#009B55]",
                        )}
                      >
                        {subItem.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </li>
          </ul>
        </nav>

        {/* Right-side Action Buttons / Logged-in User Profile */}
        <div className="flex shrink-0 items-center gap-2">
          {admin ? (
            <Link
              href="/dashboard"
              title={`${admin.fullName} — ড্যাশবোর্ড`}
              className="hidden min-h-[40px] items-center gap-2 rounded-xl border border-[#A50016] bg-white py-1 pr-2.5 pl-1.5 transition-colors hover:bg-[#A50016]/5 sm:pr-3 lg:inline-flex"
            >
              <span className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full border border-[#E8ECE8] bg-[#F8F9F7]">
                <SafeImage
                  key={avatarSrc}
                  src={avatarSrc}
                  fallbackSrc="/images/avatar-placeholder.svg"
                  alt={admin.fullName}
                  fill
                  sizes="28px"
                  className="object-cover object-top"
                />
              </span>
              <span className="hidden min-w-0 flex-col leading-tight sm:flex">
                <span className="max-w-[125px] truncate text-xs font-semibold text-[#1F1F1F] xl:max-w-[140px]">
                  {admin.fullName}
                </span>
                <span className="text-[10px] font-semibold text-[#028D47]">ড্যাশবোর্ড</span>
              </span>
            </Link>
          ) : (
            <Button
              asChild
              variant="outlineSecondary"
              size="sm"
              className="hidden lg:inline-flex"
            >
              <Link href="/login">
                <LogIn className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>অ্যাডমিন লগইন</span>
              </Link>
            </Button>
          )}
          {/* Mobile Quick Action Buttons matching compact mobile header */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <Link
              href="/donors"
              className="inline-flex min-h-[32px] items-center justify-center rounded-[6px] bg-[#5D0105] px-2.5 py-1.5 text-[11px] font-semibold leading-none whitespace-nowrap text-white transition-colors hover:bg-[#780107] active:scale-[0.98]"
            >
              দানকারী সদস্য
            </Link>
            <Link
              href="/committee"
              className="inline-flex min-h-[32px] items-center justify-center rounded-[6px] bg-[#5D0105] px-2.5 py-1.5 text-[11px] font-semibold leading-none whitespace-nowrap text-white transition-colors hover:bg-[#780107] active:scale-[0.98]"
            >
              কমিটি
            </Link>
          </div>

          <Button
            asChild
            variant="outlineSecondary"
            size="sm"
            className="hidden lg:inline-flex"
          >
            <Link href="/donors">
              <UserPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>দাতা সদস্য</span>
            </Link>
          </Button>
          <Button asChild variant="primary" size="sm" className="hidden px-5 lg:inline-flex">
            <Link href="/donate">
              <HeartHandshake className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>অনুদান দিন</span>
            </Link>
          </Button>
          <MobileNavigation open={mobileOpen} onOpenChange={setMobileOpen} admin={admin} />
        </div>
      </div>
    </header>
  );
}
