"use client";

import { ShieldCheck, User } from "lucide-react";
import { PageHeader, StatusBadge } from "@/components/dashboard/AdminUi";
import { useGetAdminMeQuery } from "@/store/redux/kjfrApi";
import { formatBengaliDate } from "@/lib/utils/format";

export default function DashboardProfilePage() {
  const { data: admin } = useGetAdminMeQuery();

  return (
    <div>
      <PageHeader
        title="অ্যাডমিন প্রোফাইল"
        description="বর্তমান লগইনকৃত সুপার অ্যাডমিন অ্যাকাউন্টের তথ্য।"
      />

      <div className="rounded-xl border border-[#DCE5DF] bg-white p-6">
        <div className="flex items-center gap-4 border-b border-[#DCE5DF] pb-5">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#078747]/10 text-[#078747]">
            <User className="h-7 w-7" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-[#202923]">
              {admin?.fullName ?? "Super Admin"}
            </h2>
            <p className="text-sm text-[#68746C]">{admin?.email}</p>
            <div className="mt-1.5 flex items-center gap-2">
              <StatusBadge label={admin?.role ?? "SUPER_ADMIN"} variant="success" />
              <StatusBadge label={admin?.isActive ? "ACTIVE" : "INACTIVE"} variant="info" />
            </div>
          </div>
        </div>

        <dl className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-bold text-[#68746C]">অ্যাকাউন্ট আইডি</dt>
            <dd className="mt-1 font-mono text-xs text-[#202923]">{admin?.id ?? "—"}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold text-[#68746C]">সর্বশেষ লগইন</dt>
            <dd className="mt-1 text-sm text-[#202923]">
              {admin?.lastLoginAt ? formatBengaliDate(admin.lastLoginAt) : "—"}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-bold text-[#68746C]">অ্যাকাউন্ট তৈরি হয়েছে</dt>
            <dd className="mt-1 text-sm text-[#202923]">
              {admin?.createdAt ? formatBengaliDate(admin.createdAt) : "—"}
            </dd>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#078747]">
            <ShieldCheck className="h-4 w-4" />
            <span>প্রোফাইল তথ্য RTK Query ক্যাশ থেকে প্রদর্শিত হচ্ছে।</span>
          </div>
        </dl>
      </div>
    </div>
  );
}
