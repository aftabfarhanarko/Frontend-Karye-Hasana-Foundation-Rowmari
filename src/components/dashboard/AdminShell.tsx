"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Activity,
  Award,
  BookOpen,
  CreditCard,
  HandCoins,
  HeartHandshake,
  Home,
  LayoutDashboard,
  Loader2,
  LogOut,
  Menu,
  RefreshCw,
  ShieldCheck,
  User,
  X,
} from "lucide-react";
import { setCsrfToken, setOnUnauthorizedHandler } from "@/lib/api/client";
import { API_TAG_TYPES } from "@/store/redux/baseApi";
import { kjfrApi, useGetAdminMeQuery, useLogoutAdminMutation } from "@/store/redux/kjfrApi";
import { useAppDispatch } from "@/store/redux/store";
import { useAdminStore } from "@/store/use-admin-store";
import { ToastList } from "./AdminUi";
import { cn } from "@/lib/utils/cn";

const NAV_ITEMS = [
  { href: "/dashboard", label: "ওভারভিউ", icon: LayoutDashboard },
  { href: "/dashboard/donations", label: "অনুদান যাচাই", icon: HandCoins },
  { href: "/dashboard/donation-funds", label: "অনুদান তহবিল", icon: HeartHandshake },
  { href: "/dashboard/payment-methods", label: "পেমেন্ট মাধ্যম", icon: CreditCard },
  { href: "/dashboard/hero", label: "হিরো সেকশন", icon: Home },
  { href: "/dashboard/activities", label: "কার্যক্রম", icon: Activity },
  { href: "/dashboard/beneficiary-stories", label: "উপকারভোগীর গল্প", icon: BookOpen },
  { href: "/dashboard/advisors", label: "উপদেষ্টা মণ্ডলী", icon: Award },
  { href: "/dashboard/profile", label: "প্রোফাইল", icon: User },
  { href: "/dashboard/security", label: "সিকিউরিটি ও লগ", icon: ShieldCheck },
];

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [mobileOpen, setMobileOpen] = useState(false);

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
    if (!isCheckingAuth && (isError || !admin)) {
      router.replace("/login");
    }
  }, [admin, isCheckingAuth, isError, router]);

  if (isCheckingAuth || isError || !admin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F4F7F5]">
        <div className="flex items-center gap-2.5 text-sm font-bold text-[#078747]">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>
            {isCheckingAuth ? "সেশন যাচাই হচ্ছে..." : "লগইন পেজে নেওয়া হচ্ছে..."}
          </span>
        </div>
      </div>
    );
  }

  const handleRefresh = () => {
    dispatch(kjfrApi.util.invalidateTags([...API_TAG_TYPES]));
    pushToast({ title: "সার্ভার থেকে সর্বশেষ তথ্য রিফ্রেশ হচ্ছে", variant: "info" });
  };

  const handleLogout = async () => {
    await logoutAdmin();
    router.replace("/login");
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-white">
      <div className="flex h-16 items-center justify-between border-b border-[#DCE5DF] px-4">
        <Link href="/dashboard" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#078747] text-xs font-black text-white">
            KJ
          </span>
          <div className="leading-tight">
            <p className="text-sm font-extrabold text-[#202923]">KJFR Admin</p>
            <p className="text-[10px] font-semibold text-[#078747]">RTK Query Cached</p>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="rounded-lg p-1 text-[#68746C] lg:hidden cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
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
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-xs font-bold transition",
                active
                  ? "bg-[#078747] text-white"
                  : "text-[#35453C] hover:bg-[#F4F7F5] hover:text-[#078747]",
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-[#DCE5DF] p-3">
        <div className="mb-2 rounded-lg bg-[#F8FAF8] px-3 py-2">
          <p className="truncate text-xs font-bold text-[#202923]">{admin.fullName}</p>
          <p className="truncate text-[11px] text-[#68746C]">{admin.email}</p>
        </div>
        <button
          type="button"
          onClick={() => void handleLogout()}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>লগআউট</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F4F7F5] text-[#202923]">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-[#DCE5DF] lg:block">
        {sidebarContent}
      </aside>

      {mobileOpen ? (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div className="fixed inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
          <div className="relative z-50 w-64 border-r border-[#DCE5DF] bg-white">
            {sidebarContent}
          </div>
        </div>
      ) : null}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-[#DCE5DF] bg-white/95 px-4 backdrop-blur-sm sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DCE5DF] text-[#202923] lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="text-sm font-bold text-[#35453C]">
              কর্জে হাসানা ফাউন্ডেশন রৌমারী — অ্যাডমিন ড্যাশবোর্ড
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleRefresh}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 py-1.5 text-xs font-bold text-[#35453C] hover:border-[#078747] hover:text-[#078747] cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>রিফ্রেশ</span>
            </button>
            <Link
              href="/"
              target="_blank"
              className="rounded-lg border border-[#DCE5DF] bg-white px-3 py-1.5 text-xs font-bold text-[#078747] hover:bg-[#F8FAF8]"
            >
              সাইট দেখুন
            </Link>
          </div>
        </header>

        <main className="mx-auto max-w-7xl p-4 sm:p-6">{children}</main>
      </div>

      <ToastList />
    </div>
  );
}
