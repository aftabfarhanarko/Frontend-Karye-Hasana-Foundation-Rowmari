"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Activity,
  Award,
  BarChart3,
  BookOpen,
  ChevronDown,
  CreditCard,
  ExternalLink,
  FileSpreadsheet,
  HandCoins,
  HeartHandshake,
  Home,
  Image as ImageIconLucide,
  LayoutDashboard,
  Loader2,
  LogOut,
  Megaphone,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  RefreshCw,
  ShieldCheck,
  User,
  Users,
  X,
} from "lucide-react";
import { setCsrfToken, setOnUnauthorizedHandler } from "@/services/api";
import {
  disconnectRealtimeSocket,
  subscribeAdminRealtimeEvents,
} from "@/services/realtime/socket";
import { API_TAG_TYPES } from "@/store/redux/baseApi";
import { kjfrApi, useGetAdminMeQuery, useLogoutAdminMutation } from "@/store/redux/kjfrApi";
import { useAppDispatch } from "@/store/redux/store";
import { useAdminStore } from "@/store/use-admin-store";
import { SafeImage } from "@/components/ui/SafeImage";
import { getAdminAvatarUrl } from "@/hooks/useOptionalAdminSession";
import { ToastList } from "./AdminUi";
import { cn } from "@/lib/utils/cn";

const NAV_GROUPS = [
  {
    groupLabel: "OVERVIEW",
    items: [{ href: "/dashboard", label: "ড্যাশবোর্ড ওভারভিউ", icon: LayoutDashboard }],
  },
  {
    groupLabel: "FINANCIAL MANAGEMENT",
    items: [
      { href: "/dashboard/donations", label: "অনুদান যাচাই ও ব্যবস্থাপনা", icon: HandCoins },
      { href: "/dashboard/qard-applications", label: "কর্জে হাসানা আবেদন", icon: FileSpreadsheet },
      { href: "/dashboard/donation-funds", label: "অনুদান তহবিলসমূহ", icon: HeartHandshake },
      { href: "/dashboard/payment-methods", label: "পেমেন্ট মাধ্যমসমূহ", icon: CreditCard },
      { href: "/dashboard/financial-reports", label: "আর্থিক প্রতিবেদন", icon: BarChart3 },
    ],
  },
  {
    groupLabel: "MEMBERS & ORGANIZATION",
    items: [
      { href: "/dashboard/donors", label: "দানকারী সদস্য", icon: Users },
      { href: "/dashboard/committee", label: "কার্যকরী কমিটি", icon: Users },
      { href: "/dashboard/advisors", label: "উপদেষ্টা মণ্ডলী", icon: Award },
    ],
  },
  {
    groupLabel: "CONTENT & ACTIVITIES",
    items: [
      { href: "/dashboard/activities", label: "কার্যক্রম ম্যানেজমেন্ট", icon: Activity },
      { href: "/dashboard/gallery", label: "কার্যক্রমের ছবি", icon: ImageIconLucide },
      { href: "/dashboard/beneficiary-stories", label: "উপকারভোগীর গল্প", icon: BookOpen },
      { href: "/dashboard/notices", label: "নোটিশ বোর্ড", icon: Megaphone },
      { href: "/dashboard/hero", label: "হিরো সেকশন", icon: Home },
    ],
  },
  {
    groupLabel: "SYSTEM",
    items: [
      { href: "/dashboard/security", label: "সিকিউরিটি ও অডিট লগ", icon: ShieldCheck },
      { href: "/dashboard/profile", label: "অ্যাডমিন প্রোফাইল", icon: User },
    ],
  },
] as const;

const FLAT_NAV_ITEMS = NAV_GROUPS.flatMap((g) =>
  g.items.map((item) => ({ ...item, groupLabel: g.groupLabel })),
);

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement | null>(null);

  const { data: admin, isLoading: isCheckingAuth, isError } = useGetAdminMeQuery();
  const [logoutAdmin] = useLogoutAdminMutation();
  const pushToast = useAdminStore((s) => s.pushToast);

  useEffect(() => {
    setOnUnauthorizedHandler(() => {
      setCsrfToken(null);
      router.replace("/login");
    });
    return () => setOnUnauthorizedHandler(null);
  }, [router]);

  useEffect(() => {
    if (!admin) return;
    const unsubscribe = subscribeAdminRealtimeEvents({
      onDonationCreated: () => {
        dispatch(kjfrApi.util.invalidateTags(["Donations", "Summary", "Funds"]));
        pushToast({ title: "নতুন অনুদান জমা হয়েছে", variant: "info" });
      },
      onDonationStatusChanged: () => {
        dispatch(kjfrApi.util.invalidateTags(["Donations", "Summary", "Funds"]));
      },
    });
    return () => {
      unsubscribe();
      disconnectRealtimeSocket();
    };
  }, [admin, dispatch, pushToast]);

  useEffect(() => {
    if (!isCheckingAuth && (isError || !admin)) {
      router.replace("/login");
    }
  }, [admin, isCheckingAuth, isError, router]);

  // Prevent background scrolling when mobile navigation drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  // Close topbar profile dropdown on outside click / Escape
  useEffect(() => {
    if (!profileMenuOpen) return;
    const onMouseDown = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setProfileMenuOpen(false);
    };
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [profileMenuOpen]);

  const currentNav =
    FLAT_NAV_ITEMS.find((item) =>
      item.href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(item.href),
    ) ?? FLAT_NAV_ITEMS[0];

  const avatarSrc = getAdminAvatarUrl(admin ?? null);
  const displayName = admin?.fullName ?? "KJFR Admin";
  const displayEmail = admin?.email ?? "সেশন যাচাই হচ্ছে...";

  const handleRefresh = () => {
    dispatch(kjfrApi.util.invalidateTags([...API_TAG_TYPES]));
    pushToast({ title: "সার্ভার থেকে সর্বশেষ তথ্য রিফ্রেশ হচ্ছে", variant: "info" });
  };

  const handleLogout = async () => {
    setProfileMenuOpen(false);
    setMobileOpen(false);
    await logoutAdmin();
    router.replace("/login");
  };

  const renderSidebar = (isMobile: boolean) => (
    <div className="flex h-full flex-col bg-white">
      <div
        className={cn(
          "flex h-16 shrink-0 items-center border-b border-[#E8ECE8] px-4",
          collapsed && !isMobile ? "justify-center" : "justify-between",
        )}
      >
        <Link href="/dashboard" className="flex min-w-0 items-center gap-2.5">
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-[10px] border border-[#E8ECE8] bg-white p-1">
            <Image
              src="/images/logo.png"
              alt="KJFR Logo"
              fill
              sizes="36px"
              className="object-contain"
            />
          </div>
          {!collapsed || isMobile ? (
            <div className="min-w-0 leading-tight">
              <p className="truncate text-[13.5px] font-semibold text-[#202923]">KJFR অ্যাডমিন</p>
              <p className="font-en truncate text-[10.5px] font-semibold tracking-wider text-[#028D47]">
                SUPER ADMIN
              </p>
            </div>
          ) : null}
        </Link>

        {isMobile ? (
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="মেনু বন্ধ করুন"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#69736D] transition-colors hover:bg-[#F5F7F4] hover:text-[#202923] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      <nav className="flex-1 space-y-4 overflow-y-auto px-3 py-4" aria-label="ড্যাশবোর্ড মেনু">
        {NAV_GROUPS.map((group) => (
          <div key={group.groupLabel}>
            {!collapsed || isMobile ? (
              <p className="font-en mb-1.5 px-2.5 text-[10px] font-semibold tracking-[0.12em] text-[#929A94]">
                {group.groupLabel}
              </p>
            ) : (
              <div className="mx-auto my-2 h-px w-6 bg-[#E8ECE8]" aria-hidden="true" />
            )}

            <div className="space-y-0.5">
              {group.items.map((item) => {
                const active =
                  item.href === "/dashboard"
                    ? pathname === "/dashboard"
                    : pathname.startsWith(item.href);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    title={collapsed && !isMobile ? item.label : undefined}
                    className={cn(
                      "group relative flex min-h-[38px] items-center gap-2.5 rounded-[10px] px-2.5 py-2 text-[13px] transition-colors",
                      collapsed && !isMobile ? "justify-center px-2" : "",
                      active
                        ? "bg-[#780107]/[0.07] font-semibold text-[#780107]"
                        : "font-medium text-[#69736D] hover:bg-[#F5F7F4] hover:text-[#202923]",
                    )}
                  >
                    {active && (!collapsed || isMobile) ? (
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-2 left-0 w-[3px] rounded-full bg-[#780107]"
                      />
                    ) : null}
                    <Icon
                      className={cn(
                        "h-4 w-4 shrink-0 transition-colors",
                        active ? "text-[#780107]" : "text-[#929A94] group-hover:text-[#202923]",
                      )}
                    />
                    {!collapsed || isMobile ? <span className="truncate">{item.label}</span> : null}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="shrink-0 border-t border-[#E8ECE8] p-3">
        {!collapsed || isMobile ? (
          <div className="mb-2 flex items-center gap-2.5 rounded-[10px] bg-[#F8F9F7] px-2.5 py-2">
            <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-[#E8ECE8] bg-white">
              <SafeImage
                key={avatarSrc}
                src={avatarSrc}
                fallbackSrc="/images/avatar-placeholder.svg"
                alt={displayName}
                fill
                sizes="32px"
                className="object-cover object-top"
              />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12px] font-semibold text-[#202923]">{displayName}</p>
              <p className="truncate text-[11px] text-[#69736D]">{displayEmail}</p>
            </div>
          </div>
        ) : null}
        <button
          type="button"
          onClick={() => void handleLogout()}
          title="লগআউট"
          className="flex min-h-[38px] w-full items-center justify-center gap-2 rounded-[10px] border border-[#E8ECE8] bg-white px-3 py-1.5 text-[12.5px] font-semibold text-[#780107] transition-colors hover:border-[#780107]/30 hover:bg-[#780107]/[0.05] cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5 shrink-0" />
          {!collapsed || isMobile ? <span>লগআউট</span> : null}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F8F9F7] text-[#202923]">
      {/* Desktop Sticky Sidebar (~250px) */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-30 hidden border-r border-[#E8ECE8] bg-white transition-all duration-200 lg:block",
          collapsed ? "w-[72px]" : "w-[252px]",
        )}
      >
        {renderSidebar(false)}
      </aside>

      {/* Mobile Navigation Drawer */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#202923]/40 transition-opacity"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full w-[260px] max-w-[78vw] border-r border-[#E8ECE8] bg-white shadow-xl">
            {renderSidebar(true)}
          </div>
        </div>
      ) : null}

      {/* Main Content Area */}
      <div
        className={cn(
          "flex min-h-screen flex-col transition-all duration-200",
          collapsed ? "lg:pl-[72px]" : "lg:pl-[252px]",
        )}
      >
        {/* Minimal White Topbar (64px) */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-[#E8ECE8] bg-white px-4 sm:px-6 lg:px-7">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="ড্যাশবোর্ড মেনু খুলুন"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E8ECE8] bg-white text-[#202923] transition-colors hover:bg-[#F5F7F4] lg:hidden cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setCollapsed((prev) => !prev)}
              aria-label={collapsed ? "সাইডবার বড় করুন" : "সাইডবার ছোট করুন"}
              className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E8ECE8] bg-white text-[#69736D] transition-colors hover:bg-[#F5F7F4] hover:text-[#202923] lg:inline-flex cursor-pointer"
            >
              {collapsed ? (
                <PanelLeftOpen className="h-4 w-4" />
              ) : (
                <PanelLeftClose className="h-4 w-4" />
              )}
            </button>

            <div className="min-w-0">
              <div className="hidden items-center gap-1.5 text-[11px] text-[#69736D] sm:flex">
                <span>অ্যাডমিন</span>
                <span className="text-[#929A94]">/</span>
                <span className="font-en tracking-wide text-[#929A94]">{currentNav.groupLabel}</span>
              </div>
              <p className="truncate text-[14px] font-semibold text-[#202923] sm:text-[15px]">
                {currentNav.label}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={handleRefresh}
              aria-label="রিফ্রেশ"
              title="সার্ভার ডেটা রিফ্রেশ করুন"
              className="inline-flex h-9 items-center gap-1.5 rounded-[10px] border border-[#E8ECE8] bg-white px-2.5 text-[12px] font-semibold text-[#202923] transition-colors hover:bg-[#F5F7F4] sm:px-3 cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5 text-[#69736D]" />
              <span className="hidden md:inline">রিফ্রেশ</span>
            </button>

            <Link
              href="/"
              target="_blank"
              className="inline-flex h-9 items-center gap-1.5 rounded-[10px] border border-[#028D47]/25 bg-[#028D47]/[0.06] px-2.5 text-[12px] font-semibold text-[#028D47] transition-colors hover:bg-[#028D47]/12 sm:px-3"
            >
              <span className="hidden sm:inline">সাইট দেখুন</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>

            {/* Admin Profile Dropdown */}
            <div ref={profileRef} className="relative">
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={profileMenuOpen}
                onClick={() => setProfileMenuOpen((v) => !v)}
                className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-[10px] border border-[#E8ECE8] bg-white py-1 pr-2 pl-1 transition-colors hover:bg-[#F5F7F4]"
              >
                <span className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full border border-[#E8ECE8] bg-[#F8F9F7]">
                  <SafeImage
                    key={avatarSrc}
                    src={avatarSrc}
                    fallbackSrc="/images/avatar-placeholder.svg"
                    alt={displayName}
                    fill
                    sizes="28px"
                    className="object-cover object-top"
                  />
                </span>
                <span className="hidden max-w-[110px] truncate text-[12px] font-semibold text-[#202923] md:inline">
                  {displayName}
                </span>
                <ChevronDown className="hidden h-3.5 w-3.5 text-[#929A94] sm:inline" />
              </button>

              {profileMenuOpen ? (
                <div
                  role="menu"
                  className="absolute right-0 z-30 mt-2 w-52 overflow-hidden rounded-[12px] border border-[#E8ECE8] bg-white p-1.5 shadow-lg"
                >
                  <div className="border-b border-[#E8ECE8] px-2.5 py-2">
                    <p className="truncate text-[12.5px] font-semibold text-[#202923]">
                      {displayName}
                    </p>
                    <p className="truncate text-[11px] text-[#69736D]">{displayEmail}</p>
                  </div>
                  <Link
                    href="/dashboard/profile"
                    role="menuitem"
                    onClick={() => setProfileMenuOpen(false)}
                    className="mt-1 flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12.5px] font-medium text-[#202923] transition-colors hover:bg-[#F5F7F4]"
                  >
                    <User className="h-3.5 w-3.5 text-[#69736D]" />
                    <span>অ্যাডমিন প্রোফাইল</span>
                  </Link>
                  <Link
                    href="/dashboard/security"
                    role="menuitem"
                    onClick={() => setProfileMenuOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12.5px] font-medium text-[#202923] transition-colors hover:bg-[#F5F7F4]"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-[#69736D]" />
                    <span>সিকিউরিটি ও অডিট লগ</span>
                  </Link>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => void handleLogout()}
                    className="mt-0.5 flex w-full cursor-pointer items-center gap-2 rounded-lg border-t border-[#E8ECE8] px-2.5 py-2 text-left text-[12.5px] font-semibold text-[#780107] transition-colors hover:bg-[#780107]/[0.05]"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>লগআউট</span>
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1360px] flex-1 px-3.5 py-5 sm:px-5 sm:py-6 lg:px-7 lg:py-7">
          {isCheckingAuth || isError || !admin ? (
            <div className="flex min-h-[55vh] items-center justify-center">
              <div className="flex items-center gap-2.5 rounded-[12px] border border-[#E8ECE8] bg-white px-5 py-3 text-[13px] font-semibold text-[#780107]">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>{isCheckingAuth ? "পেজ লোড হচ্ছে..." : "লগইন পেজে নেওয়া হচ্ছে..."}</span>
              </div>
            </div>
          ) : (
            children
          )}
        </main>
      </div>

      <ToastList />
    </div>
  );
}
