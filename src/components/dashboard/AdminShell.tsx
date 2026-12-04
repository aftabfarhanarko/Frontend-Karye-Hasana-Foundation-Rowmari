"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Activity,
  Award,
  BarChart3,
  BookOpen,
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
import { ToastList } from "./AdminUi";
import { cn } from "@/lib/utils/cn";

const NAV_ITEMS = [
  { href: "/dashboard", label: "ড্যাশবোর্ড", icon: LayoutDashboard },
  { href: "/dashboard/donations", label: "অনুদান যাচাই", icon: HandCoins },
  { href: "/dashboard/qard-applications", label: "কর্জে হাসানা আবেদন", icon: FileSpreadsheet },
  { href: "/dashboard/donation-funds", label: "অনুদান তহবিল", icon: HeartHandshake },
  { href: "/dashboard/payment-methods", label: "পেমেন্ট মাধ্যম", icon: CreditCard },
  { href: "/dashboard/financial-reports", label: "আর্থিক প্রতিবেদন", icon: BarChart3 },
  { href: "/dashboard/donors", label: "দানকারী সদস্য", icon: Users },
  { href: "/dashboard/committee", label: "কার্যকরী কমিটি", icon: Users },
  { href: "/dashboard/advisors", label: "উপদেষ্টা মণ্ডলী", icon: Award },
  { href: "/dashboard/activities", label: "কার্যক্রম", icon: Activity },
  { href: "/dashboard/gallery", label: "কার্যক্রমের ছবি", icon: ImageIconLucide },
  { href: "/dashboard/beneficiary-stories", label: "উপকারভোগীর গল্প", icon: BookOpen },
  { href: "/dashboard/notices", label: "নোটিশ বোর্ড", icon: Megaphone },
  { href: "/dashboard/hero", label: "হিরো সেকশন", icon: Home },
  { href: "/dashboard/security", label: "অডিট লগ ও সেশন", icon: ShieldCheck },
  { href: "/dashboard/profile", label: "প্রোফাইল", icon: User },
];

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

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

  if (isCheckingAuth || isError || !admin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAFAF7]">
        <div className="flex items-center gap-2.5 text-sm font-semibold text-[#A50016]">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>
            {isCheckingAuth ? "সেশন যাচাই হচ্ছে..." : "লগইন পেজে নেওয়া হচ্ছে..."}
          </span>
        </div>
      </div>
    );
  }

  const currentNav =
    NAV_ITEMS.find((item) =>
      item.href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(item.href),
    ) ?? NAV_ITEMS[0];

  const handleRefresh = () => {
    dispatch(kjfrApi.util.invalidateTags([...API_TAG_TYPES]));
    pushToast({ title: "সার্ভার থেকে সর্বশেষ তথ্য রিফ্রেশ হচ্ছে", variant: "info" });
  };

  const handleLogout = async () => {
    await logoutAdmin();
    router.replace("/login");
  };

  const renderSidebar = (isMobile: boolean) => (
    <div className="flex h-full flex-col bg-white">
      <div
        className={cn(
          "flex h-16 items-center border-b border-[#E8EAE5] px-4",
          collapsed && !isMobile ? "justify-center" : "justify-between",
        )}
      >
        <Link href="/dashboard" className="flex items-center gap-2.5 min-w-0">
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-xl border border-[#E8EAE5] bg-white p-0.5">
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
              <p className="truncate text-sm font-bold text-[#334155]">KJFR Admin</p>
              <p className="truncate text-[11px] font-medium text-[#009B55]">
                SUPER_ADMIN
              </p>
            </div>
          ) : null}
        </Link>

        {isMobile ? (
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="মেনু বন্ধ করুন"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-[#64748B] hover:bg-[#FAFAF7] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            aria-label={collapsed ? "সাইডবার বড় করুন" : "সাইডবার ছোট করুন"}
            className="hidden h-9 w-9 items-center justify-center rounded-lg text-[#64748B] hover:bg-[#FAFAF7] hover:text-[#334155] lg:inline-flex cursor-pointer"
          >
            {collapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="ড্যাশবোর্ড মেনু">
        {NAV_ITEMS.map((item) => {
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
                "flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold transition",
                collapsed && !isMobile ? "justify-center px-2" : "",
                active
                  ? "bg-[#A50016] text-white shadow-xs"
                  : "text-[#64748B] hover:bg-[#FAFAF7] hover:text-[#334155]",
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {!collapsed || isMobile ? <span className="truncate">{item.label}</span> : null}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-[#E8EAE5] p-3">
        {!collapsed || isMobile ? (
          <div className="mb-2.5 rounded-xl bg-[#FAFAF7] px-3 py-2.5">
            <p className="truncate text-xs font-bold text-[#334155]">{admin.fullName}</p>
            <p className="truncate text-[11px] text-[#64748B]">{admin.email}</p>
          </div>
        ) : null}
        <button
          type="button"
          onClick={() => void handleLogout()}
          title="লগআউট"
          className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#A50016]/20 bg-[#A50016]/5 px-3 py-2 text-xs font-semibold text-[#A50016] transition hover:bg-[#A50016]/10 cursor-pointer"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {!collapsed || isMobile ? <span>লগআউট</span> : null}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FAFAF7] text-[#334155]">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-30 hidden border-r border-[#E8EAE5] bg-white transition-all duration-200 lg:block",
          collapsed ? "w-20" : "w-64",
        )}
      >
        {renderSidebar(false)}
      </aside>

      {/* Mobile Navigation Drawer */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#334155]/45"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-50 w-60 max-w-[74vw] border-r border-[#E8EAE5] bg-white shadow-xl">
            {renderSidebar(true)}
          </div>
        </div>
      ) : null}

      {/* Main Content */}
      <div className={cn("transition-all duration-200", collapsed ? "lg:pl-20" : "lg:pl-64")}>
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-[#E8EAE5] bg-white px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="ড্যাশবোর্ড মেনু খুলুন"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E8EAE5] bg-white text-[#334155] hover:bg-[#FAFAF7] lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="min-w-0">
              <p className="hidden text-[11px] font-medium text-[#64748B] sm:block">
                কর্জে হাসানা ফাউন্ডেশন রৌমারী
              </p>
              <p className="truncate text-sm font-bold text-[#334155] sm:text-base">
                {currentNav.label}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={handleRefresh}
              aria-label="রিফ্রেশ"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#E8EAE5] bg-white px-3 py-1.5 text-xs font-semibold text-[#334155] transition hover:bg-[#FAFAF7] cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5 text-[#64748B]" />
              <span className="hidden sm:inline">রিফ্রেশ</span>
            </button>
            <Link
              href="/"
              target="_blank"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#009B55]/25 bg-[#009B55]/5 px-3 py-1.5 text-xs font-semibold text-[#009B55] transition hover:bg-[#009B55]/10"
            >
              <span className="hidden sm:inline">সাইট দেখুন</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </header>

        <main className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">{children}</main>
      </div>

      <ToastList />
    </div>
  );
}
