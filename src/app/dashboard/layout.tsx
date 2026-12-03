import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AdminShell } from "@/app/dashboard/_components/layout/AdminShell";

export const metadata: Metadata = {
  title: {
    default: "Super Admin Dashboard | কর্জে হাসানা ফাউন্ডেশন রৌমারী",
    template: "%s | Admin Dashboard — কর্জে হাসানা ফাউন্ডেশন রৌমারী",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function DashboardRootLayout({ children }: { children: ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
