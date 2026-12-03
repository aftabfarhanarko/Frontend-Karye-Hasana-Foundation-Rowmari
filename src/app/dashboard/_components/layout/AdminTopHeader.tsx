"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  LogOut,
  Menu,
  RotateCcw,
  ShieldCheck,
  UserCog,
} from "lucide-react";
import { SafeImage } from "@/components/ui/SafeImage";
import { resolveDashboardBreadcrumb } from "@/app/dashboard/_components/layout/dashboard-nav";
import { useSidebarStore } from "@/app/dashboard/_stores/sidebar.store";
import { useDashboardUiStore } from "@/app/dashboard/_stores/dashboard-ui.store";
import { useDashboardDataStore } from "@/app/dashboard/_stores/dashboard-data.store";
import { cn } from "@/lib/utils/cn";

interface AdminTopHeaderProps {
  onRequestLogout: () => void;
}

export function AdminTopHeader({ onRequestLogout }: AdminTopHeaderProps) {
  const pathname = usePathname();
  const { group, title } = resolveDashboardBreadcrumb(pathname);

  const setMobileOpen = useSidebarStore((s) => s.setMobileOpen);
  const profile = useDashboardDataStore((s) => s.profile);
  const resetAllDemoData = useDashboardDataStore((s) => s.resetAllDemoData);
  const notifications = useDashboardUiStore((s) => s.notifications);
  const markAllNotificationsRead = useDashboardUiStore((s) => s.markAllNotificationsRead);
  const markNotificationRead = useDashboardUiStore((s) => s.markNotificationRead);
  const resetNotifications = useDashboardUiStore((s) => s.resetNotifications);
  const pushToast = useDashboardUiStore((s) => s.pushToast);

  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const handleResetDemo = () => {
    resetAllDemoData();
    resetNotifications();
    pushToast({
      title: "ডেমো ডেটা রিসেট করা হয়েছে",
      description: "সকল নমুনা তথ্য প্রাথমিক অবস্থায় ফিরিয়ে আনা হয়েছে।",
      variant: "info",
    });
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#DCE5DF] bg-white/95 backdrop-blur-sm">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Mobile Menu Trigger + Breadcrumb & Current Title */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="ড্যাশবোর্ড মেনু খুলুন"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#DCE5DF] bg-white text-[#202923] hover:bg-[#F8FAF8] lg:hidden cursor-pointer"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="min-w-0">
            <nav
              aria-label="ব্রেডক্রাম্ব"
              className="hidden items-center gap-1 text-[11px] font-semibold text-[#68746C] sm:flex"
            >
              <span>KJFR Admin</span>
              <ChevronRight className="h-3 w-3" aria-hidden="true" />
              <span>{group}</span>
              <ChevronRight className="h-3 w-3" aria-hidden="true" />
              <span className="text-[#078747]">{title}</span>
            </nav>
            <p className="truncate text-sm font-extrabold text-[#202923] sm:text-base">
              {title}
            </p>
          </div>
        </div>

        {/* Right: Demo Reset + Notifications + Admin Profile Dropdown */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={handleResetDemo}
            title="প্রাথমিক ডেমো ডেটা ফিরিয়ে আনুন"
            className="hidden h-9 items-center gap-1.5 rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-2.5 text-xs font-semibold text-[#35453C] hover:border-[#078747]/40 hover:text-[#078747] md:inline-flex cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Demo</span>
          </button>

          {/* Notification Bell Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setNotifOpen((prev) => !prev);
                setProfileOpen(false);
              }}
              aria-label="নোটিফিকেশন দেখুন"
              aria-expanded={notifOpen}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DCE5DF] bg-white text-[#35453C] hover:bg-[#F8FAF8] cursor-pointer"
            >
              <Bell className="h-4.5 w-4.5" aria-hidden="true" />
              {unreadCount > 0 ? (
                <span className="absolute top-1.5 right-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#078747] px-1 text-[10px] font-bold text-white">
                  {unreadCount}
                </span>
              ) : null}
            </button>

            {notifOpen ? (
              <>
                <div
                  className="fixed inset-0 z-30"
                  onClick={() => setNotifOpen(false)}
                  aria-hidden="true"
                />
                <div className="absolute right-0 z-40 mt-2 w-[min(90vw,21rem)] overflow-hidden rounded-xl border border-[#DCE5DF] bg-white shadow-xl">
                  <div className="flex items-center justify-between border-b border-[#DCE5DF] bg-[#F8FAF8] px-4 py-2.5">
                    <span className="text-xs font-extrabold text-[#202923]">
                      অ্যাডমিন নোটিফিকেশন
                    </span>
                    {unreadCount > 0 ? (
                      <button
                        type="button"
                        onClick={markAllNotificationsRead}
                        className="text-[11px] font-bold text-[#078747] hover:underline cursor-pointer"
                      >
                        সব পঠিত চিহ্নিত করুন
                      </button>
                    ) : null}
                  </div>
                  <ul className="max-h-80 divide-y divide-[#F0F4F1] overflow-y-auto">
                    {notifications.map((n) => (
                      <li key={n.id}>
                        <Link
                          href={n.href}
                          onClick={() => {
                            markNotificationRead(n.id);
                            setNotifOpen(false);
                          }}
                          className={cn(
                            "block px-4 py-3 transition-colors hover:bg-[#F8FAF8]",
                            !n.isRead && "bg-[#DCF2E4]/35",
                          )}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-xs font-bold text-[#202923]">{n.title}</p>
                            {!n.isRead ? (
                              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#078747]" />
                            ) : null}
                          </div>
                          <p className="mt-0.5 text-xs text-[#68746C]">{n.message}</p>
                          <p className="mt-1 text-[11px] text-[#68746C]">{n.timestamp}</p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            ) : null}
          </div>

          {/* Admin Profile Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setProfileOpen((prev) => !prev);
                setNotifOpen(false);
              }}
              aria-expanded={profileOpen}
              className="flex h-10 items-center gap-2 rounded-lg border border-[#DCE5DF] bg-white pr-2.5 pl-1.5 hover:bg-[#F8FAF8] cursor-pointer"
            >
              <div className="relative h-7 w-7 overflow-hidden rounded-md border border-[#078747]/25 bg-[#F8FAF8]">
                <SafeImage
                  src={profile.avatarUrl}
                  alt={profile.fullName}
                  fill
                  sizes="28px"
                  className="object-cover object-top"
                />
              </div>
              <div className="hidden text-left sm:block">
                <p className="max-w-[130px] truncate text-xs font-bold leading-tight text-[#202923]">
                  {profile.fullNameBn}
                </p>
                <p className="text-[10px] font-semibold text-[#078747]">
                  {profile.role}
                </p>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-[#68746C]" aria-hidden="true" />
            </button>

            {profileOpen ? (
              <>
                <div
                  className="fixed inset-0 z-30"
                  onClick={() => setProfileOpen(false)}
                  aria-hidden="true"
                />
                <div className="absolute right-0 z-40 mt-2 w-60 overflow-hidden rounded-xl border border-[#DCE5DF] bg-white shadow-xl">
                  <div className="border-b border-[#DCE5DF] bg-[#F8FAF8] px-4 py-3">
                    <p className="text-sm font-extrabold text-[#202923]">
                      {profile.fullNameBn}
                    </p>
                    <p className="truncate text-xs text-[#68746C]">{profile.email}</p>
                  </div>
                  <div className="p-1.5 text-sm">
                    <Link
                      href="/dashboard/profile"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 font-semibold text-[#202923] hover:bg-[#F8FAF8] hover:text-[#078747]"
                    >
                      <UserCog className="h-4 w-4" aria-hidden="true" />
                      <span>Admin Profile</span>
                    </Link>
                    <Link
                      href="/dashboard/security"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 font-semibold text-[#202923] hover:bg-[#F8FAF8] hover:text-[#078747]"
                    >
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                      <span>Security & Sessions</span>
                    </Link>
                    <Link
                      href="/"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 font-semibold text-[#202923] hover:bg-[#F8FAF8] hover:text-[#078747]"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      <span>মূল ওয়েবসাইট দেখুন</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        onRequestLogout();
                      }}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 font-semibold text-[#B91C1C] hover:bg-[#FEE2E2]/60 cursor-pointer"
                    >
                      <LogOut className="h-4 w-4" aria-hidden="true" />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}
