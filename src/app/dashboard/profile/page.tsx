"use client";

import { ShieldCheck, User } from "lucide-react";
import {
  ErrorState,
  LoadingSkeleton,
  PageHeader,
  StatusBadge,
} from "@/components/dashboard/AdminUi";
import { useGetAdminMeQuery } from "@/store/redux/kjfrApi";
import { formatBengaliDate } from "@/lib/utils/format";

export default function DashboardProfilePage() {
  const { data: admin, isLoading, isError, refetch } = useGetAdminMeQuery();

  return (
    <div className="space-y-5">
      <PageHeader
        title="অ্যাডমিন প্রোফাইল"
        description="বর্তমান লগইনকৃত সুপার অ্যাডমিন অ্যাকাউন্টের তথ্য।"
      />

      {isLoading ? (
        <LoadingSkeleton rows={3} />
      ) : isError || !admin ? (
        <ErrorState
          description="প্রোফাইল তথ্য লোড করা যায়নি।"
          onRetry={() => void refetch()}
        />
      ) : (
        <div className="rounded-2xl border border-[#E8EAE5] bg-white p-6 shadow-[0_1px_2px_rgba(23,32,42,0.04)]">
          <div className="flex flex-col gap-4 border-b border-[#E8EAE5] pb-5 sm:flex-row sm:items-center">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#A50016]/10 text-[#A50016]">
              <User className="h-7 w-7" />
            </div>
            <div className="min-w-0">
              <h2 className="truncate text-lg font-bold text-[#334155]">{admin.fullName}</h2>
              <p className="truncate text-sm text-[#64748B]">{admin.email}</p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <StatusBadge label={admin.role} variant="danger" />
                <StatusBadge
                  label={admin.isActive ? "ACTIVE" : "INACTIVE"}
                  variant={admin.isActive ? "success" : "neutral"}
                />
              </div>
            </div>
          </div>

          <dl className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-[#FAFAF7] p-3.5">
              <dt className="text-xs font-semibold text-[#64748B]">অ্যাকাউন্ট আইডি</dt>
              <dd className="mt-1 truncate font-mono text-xs text-[#334155]">{admin.id}</dd>
            </div>
            <div className="rounded-xl bg-[#FAFAF7] p-3.5">
              <dt className="text-xs font-semibold text-[#64748B]">সর্বশেষ লগইন</dt>
              <dd className="mt-1 text-sm font-medium text-[#334155]">
                {admin.lastLoginAt ? formatBengaliDate(admin.lastLoginAt) : "—"}
              </dd>
            </div>
            <div className="rounded-xl bg-[#FAFAF7] p-3.5">
              <dt className="text-xs font-semibold text-[#64748B]">অ্যাকাউন্ট তৈরি হয়েছে</dt>
              <dd className="mt-1 text-sm font-medium text-[#334155]">
                {formatBengaliDate(admin.createdAt)}
              </dd>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-[#009B55]/5 p-3.5 text-xs font-semibold text-[#009B55]">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>প্রোফাইল তথ্য HttpOnly কুকি ও CSRF সুরক্ষিত সেশন থেকে প্রাপ্ত।</span>
            </div>
          </dl>
        </div>
      )}
    </div>
  );
}
