"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import {
  Activity,
  Award,
  BookOpen,
  CreditCard,
  HandCoins,
  LayoutDashboard,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  ShieldCheck,
  Sparkles,
  UserCog,
  Wallet,
  X,
} from "lucide-react";
import {
  DASHBOARD_NAV_GROUPS,
  type DashboardNavIconKey,
} from "@/app/dashboard/_components/layout/dashboard-nav";
import { useSidebarStore } from "@/app/dashboard/_stores/sidebar.store";
import { cn } from "@/lib/utils/cn";

function NavIcon({
  iconKey,
  className,
}: {
  iconKey: DashboardNavIconKey;
  className?: string;
}) {
  switch (iconKey) {
    case "overview":
      return <LayoutDashboard className={className} aria-hidden="true" />;
    case "hero":
      return <Sparkles className={className} aria-hidden="true" />;
    case "funds":
      return <Wallet className={className} aria-hidden="true" />;
    case "payments":
      return <CreditCard className={className} aria-hidden="true" />;
    case "donations":
      return <HandCoins className={className} aria-hidden="true" />;
    case "stories":
      return <BookOpen className={className} aria-hidden="true" />;
    case "activities":
      return <Activity className={className} aria-hidden="true" />;
    case "advisors":
      return <Award className={className} aria-hidden="true" />;
    case "profile":
      return <UserCog className={className} aria-hidden="true" />;
    case "security":
      return <ShieldCheck className={className} aria-hidden="true" />;
  }
}

interface AdminSidebarProps {
  onRequestLogout: () => void;
}

function SidebarContent({
  collapsed,
  onNavigate,
  onRequestLogout,
  showCollapseToggle,
  onToggleCollapse,
}: {
  collapsed: boolean;
  onNavigate?: () => void;
  onRequestLogout: () => void;
  showCollapseToggle?: boolean;
  onToggleCollapse?: () => void;
}) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col bg-white">
      {/* Brand Row */}
      <div
        className={cn(
          "flex h-16 shrink-0 items-center border-b border-[#DCE5DF] px-3.5",
          collapsed ? "justify-center" : "justify-between",
        )}
      >
        <Link
          href="/dashboard"
          onClick={onNavigate}
          className="flex items-center gap-2.5 overflow-hidden rounded-md focus-visible:outline-2 focus-visible:outline-[#078747]"
          title="KJFR Super Admin Dashboard"
        >
          <Image
            src="/images/logo.png"
            alt="কর্জে হাসানা ফাউন্ডেশন রৌমারী"
            width={666}
            height={375}
            className={cn("h-9 w-auto shrink-0", collapsed && "h-7")}
            loading="eager"
          />
          {!collapsed ? (
            <span className="truncate text-[11px] font-extrabold uppercase tracking-wider text-[#078747]">
              Admin
            </span>
          ) : null}
        </Link>

        {showCollapseToggle && onToggleCollapse ? (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? "সাইডবার বড় করুন" : "সাইডবার সংকুচিত করুন"}
            title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
            className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#DCE5DF] bg-[#F8FAF8] text-[#4E5D53] hover:border-[#078747]/40 hover:text-[#078747] lg:inline-flex cursor-pointer"
          >
            {collapsed ? (
              <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
            ) : (
              <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        ) : null}
      </div>

      {/* Navigation Groups */}
      <nav aria-label="ড্যাশবোর্ড নেভিগেশন" className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
        {DASHBOARD_NAV_GROUPS.map((group) => (
          <div key={group.groupLabel}>
            {!collapsed ? (
              <p className="mb-1.5 px-2.5 text-[11px] font-bold uppercase tracking-wider text-[#68746C]">
                {group.groupLabel}
              </p>
            ) : (
              <div className="mx-auto mb-2 h-px w-6 bg-[#DCE5DF]" aria-hidden="true" />
            )}

            <ul className="space-y-1">
              {group.items.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      aria-current={isActive ? "page" : undefined}
                      title={collapsed ? item.label : undefined}
                      className={cn(
                        "flex min-h-[40px] items-center rounded-lg px-2.5 py-2 text-sm font-semibold transition-colors",
                        collapsed ? "justify-center" : "gap-3",
                        isActive
                          ? "bg-[#DCF2E4] text-[#056B38]"
                          : "text-[#35453C] hover:bg-[#F8FAF8] hover:text-[#078747]",
                      )}
                    >
                      <NavIcon
                        iconKey={item.icon}
                        className={cn(
                          "h-[18px] w-[18px] shrink-0",
                          isActive ? "text-[#078747]" : "text-[#54665B]",
                        )}
                      />
                      {!collapsed ? (
                        <span className="truncate">{item.label}</span>
                      ) : null}
                    </Link>
                  </li>
                );
              })}

              {group.groupLabel === "System" ? (
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate?.();
                      onRequestLogout();
                    }}
                    title={collapsed ? "Logout" : undefined}
                    className={cn(
                      "flex min-h-[40px] w-full items-center rounded-lg px-2.5 py-2 text-sm font-semibold text-[#B91C1C] transition-colors hover:bg-[#FEE2E2]/60 cursor-pointer",
                      collapsed ? "justify-center" : "gap-3",
                    )}
                  >
                    <LogOut className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                    {!collapsed ? <span>Logout</span> : null}
                  </button>
                </li>
              ) : null}
            </ul>
          </div>
        ))}
      </nav>

      {/* Single SUPER_ADMIN Footer Indicator */}
      <div className="border-t border-[#DCE5DF] p-3">
        <div
          className={cn(
            "flex items-center rounded-lg bg-[#F8FAF8] px-2.5 py-2",
            collapsed ? "justify-center" : "gap-2.5",
          )}
        >
          <span
            className="h-2 w-2 shrink-0 rounded-full bg-[#078747]"
            aria-hidden="true"
          />
          {!collapsed ? (
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-[#202923]">SUPER_ADMIN</p>
              <p className="truncate text-[11px] text-[#68746C]">
                Mock Frontend Prototype
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function AdminSidebar({ onRequestLogout }: AdminSidebarProps) {
  const collapsed = useSidebarStore((s) => s.collapsed);
  const toggleCollapsed = useSidebarStore((s) => s.toggleCollapsed);
  const mobileOpen = useSidebarStore((s) => s.mobileOpen);
  const setMobileOpen = useSidebarStore((s) => s.setMobileOpen);

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside
        aria-label="অ্যাডমিন সাইডবার"
        className={cn(
          "sticky top-0 hidden h-screen shrink-0 border-r border-[#DCE5DF] bg-white transition-[width] duration-200 lg:block",
          collapsed ? "w-[76px]" : "w-[260px]",
        )}
      >
        <SidebarContent
          collapsed={collapsed}
          showCollapseToggle
          onToggleCollapse={toggleCollapsed}
          onRequestLogout={onRequestLogout}
        />
      </aside>

      {/* Mobile Responsive Drawer */}
      <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px] lg:hidden" />
          <Dialog.Content
            aria-describedby={undefined}
            className="fixed inset-y-0 left-0 z-50 flex w-[min(84vw,17rem)] flex-col border-r border-[#DCE5DF] bg-white shadow-2xl focus:outline-none lg:hidden"
          >
            <Dialog.Title className="sr-only">
              কর্জে হাসানা ফাউন্ডেশন রৌমারী অ্যাডমিন মেনু
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="ড্রয়ার বন্ধ করুন"
                className="absolute top-3.5 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] text-[#202923] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </Dialog.Close>

            <SidebarContent
              collapsed={false}
              onNavigate={() => setMobileOpen(false)}
              onRequestLogout={onRequestLogout}
            />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
