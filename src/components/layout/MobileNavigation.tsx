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
  LayoutDashboard,
  LogIn,
  LogOut,
  MapPin,
  Megaphone,
  Network,
  Users,
  UsersRound,
  X,
} from "lucide-react";
import {
  MOBILE_SIDEBAR_ITEMS,
  SITE_BRAND,
  type SidebarIconKey,
} from "@/constants/site";
import type { AdminUser } from "@/lib/api/admin";
import { getAdminAvatarUrl } from "@/hooks/useOptionalAdminSession";
import { useLogoutAdminMutation } from "@/store/redux/kjfrApi";
import { useUiStore } from "@/store/use-ui-store";
import { SafeImage } from "@/components/ui/SafeImage";
import { cn } from "@/lib/utils/cn";

interface MobileNavigationProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  admin?: AdminUser | null;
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

export function MobileNavigation({ open, onOpenChange, admin = null }: MobileNavigationProps) {
  const pathname = usePathname();
  const locale = useUiStore((s) => s.locale);
  const setLocale = useUiStore((s) => s.setLocale);
  const [logoutAdmin] = useLogoutAdminMutation();
  const isEnglish = locale === "en";
  const avatarSrc = getAdminAvatarUrl(admin);

  const handleLogout = async () => {
    try {
      await logoutAdmin().unwrap();
    } catch {
      // Clear local drawer regardless of network response
    } finally {
      onOpenChange(false);
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label="নেভিগেশন মেনু খুলুন"
          aria-expanded={open}
          aria-controls="mobile-nav-drawer"
          className="inline-flex h-10 w-10 items-center justify-center rounded-[11px] border border-[#E8ECE8] bg-[#F8F9F7] text-[#202923] shadow-[0_1px_2px_rgba(32,41,35,0.04)] transition-all duration-150 hover:border-[#780107]/30 hover:bg-white hover:text-[#780107] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#028D47] lg:hidden cursor-pointer"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="h-[18px] w-[18px]"
          >
            <path
              d="M4 7H20"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M7 12H20"
              stroke="#028D47"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M4 17H20"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] transition-opacity lg:hidden" />
        <Dialog.Content
          id="mobile-nav-drawer"
          aria-describedby={undefined}
          className="fixed inset-y-0 left-0 z-50 flex w-[min(74vw,16.5rem)] flex-col bg-white shadow-2xl focus:outline-none lg:hidden"
        >
          {/* Drawer Header with Logo and Soft Gray-Green Close Button */}
          <div className="flex items-center justify-between border-b border-[#E8EAE5] px-4 py-3.5">
            <Dialog.Title className="sr-only">{SITE_BRAND.fullNameBn}</Dialog.Title>
            <Link
              href="/"
              onClick={() => onOpenChange(false)}
              className="flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-[#009B55]"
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
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#EAF1EC] text-[#64748B] transition-colors hover:bg-[#E8EAE5] cursor-pointer"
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
                          ? "bg-[#DCF2E4] text-[#009B55]"
                          : "text-[#334155] hover:bg-[#FAFAF7] hover:text-[#009B55]",
                      )}
                    >
                      <SidebarIcon
                        iconKey={item.icon}
                        className={cn(
                          "h-[18px] w-[18px] shrink-0",
                          isActive ? "text-[#009B55]" : "text-[#334155]",
                        )}
                      />
                      <span className="flex flex-col leading-snug">
                        <span
                          className={cn(
                            "text-[14.5px]",
                            isActive ? "font-bold text-[#009B55]" : "font-semibold text-[#334155]",
                          )}
                        >
                          {mainLabel}
                        </span>
                        {subLabel ? (
                          <span
                            className={cn(
                              "text-[13.5px]",
                              isActive ? "font-bold text-[#009B55]" : "font-semibold text-[#334155]",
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
          <div className="space-y-2.5 border-t border-[#E8EAE5] bg-white px-3.5 py-3.5">
            <div
              role="group"
              aria-label="ভাষা নির্বাচন"
              className="grid grid-cols-2 overflow-hidden rounded-lg border border-[#E8EAE5] bg-white"
            >
              <button
                type="button"
                aria-pressed={locale === "bn"}
                onClick={() => setLocale("bn")}
                className={cn(
                  "py-2 text-center text-sm transition-colors cursor-pointer",
                  locale === "bn"
                    ? "bg-[#A7E2BE] font-bold text-[#008046]"
                    : "bg-white font-semibold text-[#334155] hover:bg-[#FAFAF7]",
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
                    ? "bg-[#A7E2BE] font-bold text-[#008046]"
                    : "bg-white font-semibold text-[#334155] hover:bg-[#FAFAF7]",
                )}
              >
                EN
              </button>
            </div>

            {admin ? (
              <div className="space-y-2">
                <Link
                  href="/dashboard"
                  onClick={() => onOpenChange(false)}
                  className="flex items-center gap-3 rounded-lg border border-[#E8ECE8] bg-[#F8F9F7] px-3 py-2.5 transition-colors hover:border-[#780107] hover:bg-white"
                >
                  <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#E8ECE8] bg-white">
                    <SafeImage
                      key={avatarSrc}
                      src={avatarSrc}
                      fallbackSrc="/images/avatar-placeholder.svg"
                      alt={admin.fullName}
                      fill
                      sizes="40px"
                      className="object-cover object-top"
                    />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-[#1F1F1F]">
                      {admin.fullName}
                    </p>
                    <p className="truncate text-xs text-[#333333]">{admin.email}</p>
                  </div>
                </Link>
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/dashboard"
                    onClick={() => onOpenChange(false)}
                    className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-[#780107] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#5D0105]"
                  >
                    <LayoutDashboard className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{isEnglish ? "Dashboard" : "ড্যাশবোর্ড"}</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => void handleLogout()}
                    className="flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#E8ECE8] bg-white px-3 py-2 text-xs font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F9F7]"
                  >
                    <LogOut className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{isEnglish ? "Logout" : "লগআউট"}</span>
                  </button>
                </div>
              </div>
            ) : (
              <Link
                href="/login"
                onClick={() => onOpenChange(false)}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#780107] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#5D0105]"
              >
                <LogIn className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{isEnglish ? "Admin Login" : "অ্যাডমিন লগইন"}</span>
              </Link>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
