"use client";

import Link from "next/link";
import {
  Activity,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  HandCoins,
  HeartHandshake,
  Wallet,
  XCircle,
} from "lucide-react";
import { PageHeader, StatCard, StatusBadge } from "@/components/dashboard/AdminUi";
import { useGetAdminDonationsQuery, useGetDashboardSummaryQuery } from "@/store/redux/kjfrApi";
import { formatBdt, formatBengaliDate, toBengaliDigits } from "@/lib/utils/format";

export default function DashboardOverviewPage() {
  const { data: summary } = useGetDashboardSummaryQuery();
  const { data: donations = [] } = useGetAdminDonationsQuery();

  const verifiedAmount = Number(summary?.totalVerifiedDonationAmount ?? 0);
  const totalSubmitted = summary?.totalDonationsSubmitted ?? donations.length;
  const totalApproved =
    summary?.totalApprovedDonations ?? donations.filter((d) => d.status === "APPROVED").length;
  const totalPending =
    summary?.totalPendingDonations ?? donations.filter((d) => d.status === "PENDING").length;
  const totalRejected =
    summary?.totalRejectedDonations ?? donations.filter((d) => d.status === "REJECTED").length;

  const recentDonations = [...donations]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 6);

  return (
    <div>
      <PageHeader
        title="ড্যাশবোর্ড ওভারভিউ"
        description="Redux Toolkit (RTK Query) ক্যাশসহ লাইভ সার্ভার থেকে প্রাপ্ত অনুদান ও কনটেন্ট সারসংক্ষেপ।"
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="যাচাইকৃত মোট অনুদান"
          value={formatBdt(verifiedAmount)}
          sublabel={`${toBengaliDigits(totalApproved)}টি অনুমোদিত অনুদান`}
          icon={<Wallet className="h-5 w-5" />}
          tone="green"
        />
        <StatCard
          label="মোট জমা অনুদান"
          value={toBengaliDigits(totalSubmitted)}
          sublabel="সর্বমোট ট্রানজেকশন"
          icon={<HandCoins className="h-5 w-5" />}
          tone="slate"
        />
        <StatCard
          label="অপেক্ষমাণ যাচাই"
          value={toBengaliDigits(totalPending)}
          sublabel="PENDING অনুদান"
          icon={<Clock className="h-5 w-5" />}
          tone="amber"
        />
        <StatCard
          label="বাতিলকৃত অনুদান"
          value={toBengaliDigits(totalRejected)}
          sublabel="REJECTED অনুদান"
          icon={<XCircle className="h-5 w-5" />}
          tone="burgundy"
        />
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="অনুদান তহবিল"
          value={toBengaliDigits(summary?.totalDonationFunds ?? 0)}
          icon={<HeartHandshake className="h-5 w-5" />}
        />
        <StatCard
          label="কার্যক্রম"
          value={toBengaliDigits(summary?.totalActivities ?? 0)}
          icon={<Activity className="h-5 w-5" />}
        />
        <StatCard
          label="উপকারভোগীর গল্প"
          value={toBengaliDigits(summary?.totalBeneficiaryStories ?? 0)}
          icon={<BookOpen className="h-5 w-5" />}
        />
        <StatCard
          label="উপদেষ্টা মণ্ডলী"
          value={toBengaliDigits(summary?.totalAdvisors ?? 0)}
          icon={<Award className="h-5 w-5" />}
        />
      </div>

      <div className="mt-6 rounded-xl border border-[#DCE5DF] bg-white p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-extrabold text-[#202923]">সাম্প্রতিক অনুদানসমূহ</h2>
          <Link
            href="/dashboard/donations"
            className="text-xs font-bold text-[#078747] hover:underline"
          >
            সব অনুদান দেখুন →
          </Link>
        </div>

        {recentDonations.length === 0 ? (
          <p className="py-8 text-center text-sm text-[#68746C]">কোনো অনুদান পাওয়া যায়নি।</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#DCE5DF] text-xs text-[#68746C]">
                  <th className="py-2.5 pr-4 font-bold">দাতা</th>
                  <th className="py-2.5 pr-4 font-bold">তহবিল</th>
                  <th className="py-2.5 pr-4 font-bold">পরিমাণ</th>
                  <th className="py-2.5 pr-4 font-bold">TrxID</th>
                  <th className="py-2.5 pr-4 font-bold">অবস্থা</th>
                  <th className="py-2.5 font-bold">তারিখ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE5DF]/60">
                {recentDonations.map((item) => (
                  <tr key={item.id}>
                    <td className="py-3 pr-4 font-semibold text-[#202923]">
                      <div>{item.donorName || "নাম প্রকাশে অনিচ্ছুক"}</div>
                      <div className="text-xs text-[#68746C]">{item.donorMobile}</div>
                    </td>
                    <td className="py-3 pr-4 text-xs text-[#35453C]">
                      {item.fundTitle || "সাধারণ তহবিল"}
                    </td>
                    <td className="py-3 pr-4 font-bold text-[#078747]">
                      {formatBdt(Number(item.amount))}
                    </td>
                    <td className="py-3 pr-4 font-mono text-xs text-[#35453C]">
                      {item.transactionId}
                    </td>
                    <td className="py-3 pr-4">
                      {item.status === "APPROVED" ? (
                        <StatusBadge label="অনুমোদিত" variant="success" />
                      ) : item.status === "REJECTED" ? (
                        <StatusBadge label="বাতিল" variant="danger" />
                      ) : (
                        <StatusBadge label="অপেক্ষমাণ" variant="warning" />
                      )}
                    </td>
                    <td className="py-3 text-xs text-[#68746C]">
                      {formatBengaliDate(item.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs text-[#68746C]">
        <CheckCircle2 className="h-4 w-4 text-[#078747]" />
        <span>RTK Query দ্বারা ডেটা স্বয়ংক্রিয়ভাবে ক্যাশ ও সিঙ্ক করা হচ্ছে।</span>
      </div>
    </div>
  );
}
