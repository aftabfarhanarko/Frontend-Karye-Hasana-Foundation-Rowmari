"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { AdminSidebar } from "@/app/dashboard/_components/layout/AdminSidebar";
import { AdminTopHeader } from "@/app/dashboard/_components/layout/AdminTopHeader";
import { ConfirmDialog } from "@/app/dashboard/_components/shared/ConfirmDialog";
import { ToastContainer } from "@/app/dashboard/_components/shared/ToastContainer";
import { useDashboardUiStore } from "@/app/dashboard/_stores/dashboard-ui.store";

export function AdminShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [logoutOpen, setLogoutOpen] = useState(false);
  const pushToast = useDashboardUiStore((s) => s.pushToast);

  const handleConfirmLogout = () => {
    pushToast({
      title: "ডেমো সেশন থেকে লগআউট সম্পন্ন",
      description: "মূল ফাউন্ডেশন ওয়েবসাইটে ফিরে যাওয়া হচ্ছে।",
      variant: "info",
    });
    router.push("/");
  };

  return (
    <div className="flex min-h-screen bg-[#F5F8F6] text-[#202923]">
      <AdminSidebar onRequestLogout={() => setLogoutOpen(true)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <AdminTopHeader onRequestLogout={() => setLogoutOpen(true)} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-[1440px]">{children}</div>
        </main>
      </div>

      <ToastContainer />

      <ConfirmDialog
        open={logoutOpen}
        onOpenChange={setLogoutOpen}
        title="সুপার অ্যাডমিন সেশন থেকে লগআউট করবেন?"
        description="এটি একটি ফ্রন্টএন্ড প্রোটোটাইপ সেশন। লগআউট করলে আপনি পাবলিক ফাউন্ডেশন ওয়েবসাইটে ফিরে যাবেন।"
        confirmLabel="হ্যাঁ, লগআউট করুন"
        cancelLabel="থাকুন"
        variant="danger"
        onConfirm={handleConfirmLogout}
      />
    </div>
  );
}
