"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import {
  BarChart3,
  HandCoins,
  Home,
  Image as ImageIcon,
  Layers,
  MapPin,
  Megaphone,
  Menu,
  Network,
  User,
  Users,
  UsersRound,
  X,
} from "lucide-react";
import {
  MOBILE_SIDEBAR_ITEMS,
  SITE_BRAND,
  type SidebarIconKey,
} from "@/constants/site";
import { useUiStore } from "@/store/use-ui-store";
import { cn } from "@/lib/utils/cn";

interface MobileNavigationProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function SidebarIcon({
  iconKey,
  className,
}: {
  iconKey: SidebarIconKey;
  className?: string;
}) {
  switch (iconKey) {
    case "home":
      return <Home className={className} aria-hidden="true" />;
    case "users":
      return <Users className={className} aria-hidden="true" />;
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
    case "hand-coins":
      return <HandCoins className={className} aria-hidden="true" />;
    case "bar-chart":
      return <BarChart3 className={className} aria-hidden="true" />;
    case "donor-users":
      return <UsersRound className={className} aria-hidden="true" />;
    case "committee":
      return <Network className={className} aria-hidden="true" />;
    case "megaphone":
      return <Megaphone className={className} aria-hidden="true" />;
    case "image":
      return <ImageIcon className={className} aria-hidden="true" />;
    case "map-pin":
      return <MapPin className={className} aria-hidden="true" />;
  }
}

export function MobileNavigation({ open, onOpenChange }: MobileNavigationProps) {
  const pathname = usePathname();
  const locale = useUiStore((s) => s.locale);
  const setLocale = useUiStore((s) => s.setLocale);
  const isEnglish = locale === "en";

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label="নেভিগেশন মেনু খুলুন"
          aria-expanded={open}
          aria-controls="mobile-nav-drawer"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#DCE5DF] bg-white text-[#078747] transition-colors hover:bg-[#078747]/8 lg:hidden cursor-pointer"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] transition-opacity lg:hidden" />
        <Dialog.Content
          id="mobile-nav-drawer"
          aria-describedby={undefined}
          className="fixed inset-y-0 left-0 z-50 flex w-[min(86vw,21rem)] flex-col bg-white shadow-2xl focus:outline-none lg:hidden"
        >
          {/* Drawer Header with Logo and Soft Gray-Green Close Button */}
          <div className="flex items-center justify-between border-b border-[#ECF2EE] px-4 py-3.5">
            <Dialog.Title className="sr-only">{SITE_BRAND.fullNameBn}</Dialog.Title>
            <Link
              href="/"
              onClick={() => onOpenChange(false)}
              className="flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-[#078747]"
            >
              <Image
                src="/images/logo.png"
                alt={SITE_BRAND.fullNameBn}
                width={666}
                height={375}
                className="h-11 w-auto"
                loading="eager"
              />
            </Link>

            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="মেনু বন্ধ করুন"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#EAF1EC] text-[#4B5E53] transition-colors hover:bg-[#DCE5DF] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          {/* Scrollable Sidebar Links */}
          <nav aria-label="মোবাইল নেভিগেশন" className="flex-1 overflow-y-auto px-3 py-2.5">
            <ul>
              {MOBILE_SIDEBAR_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                const mainLabel = isEnglish ? item.labelEn : item.labelBn;
                const subLabel = isEnglish ? item.subLabelEn : item.subLabelBn;

                return (
                  <li
                    key={item.href}
                    className={cn(!isActive && "border-b border-[#F0F4F1] last:border-b-0")}
                  >
                    <Link
                      href={item.href}
                      onClick={() => onOpenChange(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex min-h-[46px] items-center gap-3.5 rounded-lg px-3.5 py-2.5 transition-colors",
                        isActive
                          ? "bg-[#DCF2E4] text-[#078747]"
                          : "text-[#202923] hover:bg-[#F8FAF8] hover:text-[#078747]",
                      )}
                    >
                      <SidebarIcon
                        iconKey={item.icon}
                        className={cn(
                          "h-[18px] w-[18px] shrink-0",
                          isActive ? "text-[#078747]" : "text-[#35453C]",
                        )}
                      />
                      <span className="flex flex-col leading-snug">
                        <span
                          className={cn(
                            "text-[14.5px]",
                            isActive ? "font-bold text-[#078747]" : "font-semibold text-[#202923]",
                          )}
                        >
                          {mainLabel}
                        </span>
                        {subLabel ? (
                          <span
                            className={cn(
                              "text-[13.5px]",
                              isActive ? "font-bold text-[#078747]" : "font-semibold text-[#202923]",
                            )}
                          >
                            {subLabel}
                          </span>
                        ) : null}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Bottom Language Segmented Switch + Warm Gold Account Button */}
          <div className="space-y-2.5 border-t border-[#ECF2EE] bg-white px-3.5 py-3.5">
            <div
              role="group"
              aria-label="ভাষা নির্বাচন"
              className="grid grid-cols-2 overflow-hidden rounded-lg border border-[#DCE5DF] bg-white"
            >
              <button
                type="button"
                aria-pressed={locale === "bn"}
                onClick={() => setLocale("bn")}
                className={cn(
                  "py-2 text-center text-sm transition-colors cursor-pointer",
                  locale === "bn"
                    ? "bg-[#A7E2BE] font-bold text-[#064B36]"
                    : "bg-white font-semibold text-[#202923] hover:bg-[#F8FAF8]",
                )}
              >
                বাংলা
              </button>
              <button
                type="button"
                aria-pressed={locale === "en"}
                onClick={() => setLocale("en")}
                className={cn(
                  "py-2 text-center text-sm transition-colors cursor-pointer",
                  locale === "en"
                    ? "bg-[#A7E2BE] font-bold text-[#064B36]"
                    : "bg-white font-semibold text-[#202923] hover:bg-[#F8FAF8]",
                )}
              >
                EN
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/account"
                onClick={() => onOpenChange(false)}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#E6B85C] bg-[#F3DF8E]/80 px-3 py-2.5 text-sm font-bold text-[#202923] transition-colors hover:bg-[#F3DF8E]"
              >
                <User className="h-4 w-4 text-[#35453C]" aria-hidden="true" />
                <span>{isEnglish ? "My Account" : "আমার অ্যাকাউন্ট"}</span>
              </Link>
              <Link
                href="/login"
                onClick={() => onOpenChange(false)}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#B42332]/25 bg-[#B42332] px-3 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#981D2A]"
              >
                <span>{isEnglish ? "Admin Login" : "অ্যাডমিন লগইন"}</span>
              </Link>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
