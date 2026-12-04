"use client";

import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import {
  ErrorState,
  LoadingSkeleton,
  PageHeader,
  StatusBadge,
} from "@/components/dashboard/AdminUi";
import { SafeImage } from "@/components/ui/SafeImage";
import { getAdminAvatarUrl } from "@/hooks/useOptionalAdminSession";
import { useGetAdminMeQuery } from "@/store/redux/kjfrApi";
import { formatBengaliDate } from "@/lib/utils/format";

export default function DashboardProfilePage() {
  const { data: admin, isLoading, isError, refetch } = useGetAdminMeQuery();
  const avatarSrc = getAdminAvatarUrl(admin ?? null);

  return (
    <div className="space-y-5">
      <PageHeader
        breadcrumb={[{ label: "অ্যাডমিন প্রোফাইল" }]}
        title="অ্যাডমিন প্রোফাইল"
        description="আপনার অ্যাকাউন্ট তথ্য এবং সিকিউরিটি স্টেটাস পর্যবেক্ষণ করুন।"
      />

      {isLoading ? (
        <LoadingSkeleton rows={3} />
      ) : isError || !admin ? (
        <ErrorState
          description="প্রোফাইল তথ্য লোড করা যায়নি।"
          onRetry={() => void refetch()}
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Account Info Card */}
          <div className="rounded-[12px] border border-[#E8ECE8] bg-white p-5 sm:p-6 lg:col-span-8">
            <div className="flex flex-col gap-4 border-b border-[#E8ECE8] pb-5 sm:flex-row sm:items-center">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-[#E8ECE8] bg-[#F8F9F7]">
                <SafeImage
                  key={avatarSrc}
                  src={avatarSrc}
                  fallbackSrc="/images/avatar-placeholder.svg"
                  alt={admin.fullName}
                  fill
                  sizes="64px"
                  className="object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <h2 className="truncate text-[18px] font-semibold text-[#202923]">
                  {admin.fullName}
                </h2>
                <p className="truncate text-[13px] text-[#69736D]">{admin.email}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <StatusBadge label={admin.role} variant="danger" />
                  <StatusBadge
                    label={admin.isActive ? "ACTIVE" : "INACTIVE"}
                    variant={admin.isActive ? "success" : "neutral"}
                  />
                </div>
              </div>
            </div>

            <dl className="mt-5 grid gap-3.5 sm:grid-cols-2">
              <div className="rounded-[10px] border border-[#E8ECE8] bg-[#F8F9F7] p-3.5">
                <dt className="text-[11.5px] font-semibold text-[#69736D]">অ্যাকাউন্ট আইডি</dt>
                <dd className="mt-1 truncate font-mono text-[12px] text-[#202923]">{admin.id}</dd>
              </div>
              <div className="rounded-[10px] border border-[#E8ECE8] bg-[#F8F9F7] p-3.5">
                <dt className="text-[11.5px] font-semibold text-[#69736D]">সর্বশেষ লগইন</dt>
                <dd className="mt-1 text-[13px] font-medium text-[#202923]">
                  {admin.lastLoginAt ? formatBengaliDate(admin.lastLoginAt) : "—"}
                </dd>
              </div>
              <div className="rounded-[10px] border border-[#E8ECE8] bg-[#F8F9F7] p-3.5 sm:col-span-2">
                <dt className="text-[11.5px] font-semibold text-[#69736D]">অ্যাকাউন্ট তৈরি হয়েছে</dt>
                <dd className="mt-1 text-[13px] font-medium text-[#202923]">
                  {formatBengaliDate(admin.createdAt)}
                </dd>
              </div>
            </dl>
          </div>

          {/* Separated Security Panel */}
          <div className="rounded-[12px] border border-[#E8ECE8] bg-white p-5 sm:p-6 lg:col-span-4">
            <div className="flex items-center gap-2 border-b border-[#E8ECE8] pb-3.5">
              <ShieldCheck className="h-4.5 w-4.5 text-[#028D47]" />
              <h3 className="text-[15px] font-semibold text-[#202923]">সিকিউরিটি ও সেশন</h3>
            </div>
            <p className="mt-3 text-[12.5px] leading-relaxed text-[#69736D]">
              আপনার অ্যাডমিন অ্যাকাউন্ট HttpOnly কুকি এবং CSRF টোকেনের মাধ্যমে সুরক্ষিত রয়েছে।
            </p>
            <div className="mt-4 space-y-2.5">
              <Link
                href="/dashboard/security"
                className="flex min-h-[40px] w-full items-center justify-center rounded-[10px] border border-[#E8ECE8] bg-[#F8F9F7] px-4 py-2 text-[12.5px] font-semibold text-[#202923] transition-colors hover:border-[#780107]/35 hover:text-[#780107]"
              >
                সক্রিয় সেশন ও অডিট লগ দেখুন
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
