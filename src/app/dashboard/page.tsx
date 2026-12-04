"use client";

import Link from "next/link";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock,
  HandCoins,
  HeartHandshake,
  Home,
  Plus,
  Wallet,
  XCircle,
} from "lucide-react";
import {
  EmptyState,
  ErrorState,
  LoadingSkeleton,
  PageHeader,
  StatCard,
  StatusBadge,
} from "@/components/dashboard/AdminUi";
import {
  useGetAdminActivitiesQuery,
  useGetAdminDonationsQuery,
  useGetAdminFundsQuery,
  useGetDashboardSummaryQuery,
} from "@/store/redux/kjfrApi";
import { formatBdt, formatBengaliDate, toBengaliDigits } from "@/lib/utils/format";

export default function DashboardOverviewPage() {
  const {
    data: summary,
    isLoading: summaryLoading,
    isError: summaryError,
    refetch: refetchSummary,
  } = useGetDashboardSummaryQuery();
  const { data: donations = [], isLoading: donationsLoading } = useGetAdminDonationsQuery();
  const { data: funds = [] } = useGetAdminFundsQuery();
  const { data: activities = [] } = useGetAdminActivitiesQuery();

  const verifiedAmount = Number(summary?.totalVerifiedDonationAmount ?? 0);
  const totalSubmitted = summary?.totalDonationsSubmitted ?? donations.length;
  const totalApproved =
    summary?.totalApprovedDonations ?? donations.filter((d) => d.status === "APPROVED").length;
  const totalPending =
    summary?.totalPendingDonations ?? donations.filter((d) => d.status === "PENDING").length;
  const totalRejected =
    summary?.totalRejectedDonations ?? donations.filter((d) => d.status === "REJECTED").length;

  const activeFundsCount =
    funds.length > 0
      ? funds.filter((f) => f.isActive).length
      : (summary?.totalDonationFunds ?? 0);
  const publishedActivitiesCount =
    activities.length > 0
      ? activities.filter((a) => a.isPublished).length
      : (summary?.totalActivities ?? 0);

  const safeTotal = Math.max(1, totalSubmitted);
  const approvedPct = Math.round((totalApproved / safeTotal) * 100);
  const pendingPct = Math.round((totalPending / safeTotal) * 100);
  const rejectedPct = Math.max(0, 100 - approvedPct - pendingPct);

  const recentDonations = [...donations]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 5);

  if (summaryError) {
    return (
      <div>
        <PageHeader
          title="ড্যাশবোর্ড ওভারভিউ"
          description="কর্জে হাসানা ফাউন্ডেশন রৌমারীর সার্বিক কার্যক্রমের সারসংক্ষেপ।"
        />
        <ErrorState
          description="সার্ভার থেকে ড্যাশবোর্ড সারসংক্ষেপ লোড করা যায়নি।"
          onRetry={() => void refetchSummary()}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="ড্যাশবোর্ড ওভারভিউ"
        description="লাইভ ব্যাকএন্ড ডেটা থেকে প্রাপ্ত অনুদান, তহবিল এবং কার্যক্রমের সারসংক্ষেপ।"
        action={
          <Link
            href="/dashboard/donations"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#B42332] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#981D2A]"
          >
            <HandCoins className="h-4 w-4" />
            <span>অনুদান যাচাই করুন</span>
          </Link>
        }
      />

      {summaryLoading ? (
        <LoadingSkeleton rows={3} />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard
            label="মোট অনুদান"
            value={toBengaliDigits(totalSubmitted)}
            sublabel={`যাচাইকৃত মোট অর্থ: ${formatBdt(verifiedAmount)}`}
            icon={<Wallet className="h-5 w-5" />}
            tone="red"
          />
          <StatCard
            label="অপেক্ষমাণ অনুদান (Pending)"
            value={toBengaliDigits(totalPending)}
            sublabel="যাচাইয়ের জন্য অপেক্ষমাণ"
            icon={<Clock className="h-5 w-5" />}
            tone="amber"
          />
          <StatCard
            label="অনুমোদিত অনুদান (Approved)"
            value={toBengaliDigits(totalApproved)}
            sublabel={formatBdt(verifiedAmount)}
            icon={<CheckCircle2 className="h-5 w-5" />}
            tone="green"
          />
          <StatCard
            label="বাতিলকৃত অনুদান (Rejected)"
            value={toBengaliDigits(totalRejected)}
            sublabel="যাচাইয়ে বাতিল হয়েছে"
            icon={<XCircle className="h-5 w-5" />}
            tone="red"
          />
          <StatCard
            label="সক্রিয় অনুদান তহবিল"
            value={toBengaliDigits(activeFundsCount)}
            sublabel={`মোট তহবিল: ${toBengaliDigits(summary?.totalDonationFunds ?? funds.length)}`}
            icon={<HeartHandshake className="h-5 w-5" />}
            tone="green"
          />
          <StatCard
            label="প্রকাশিত কার্যক্রম"
            value={toBengaliDigits(publishedActivitiesCount)}
            sublabel={`মোট কার্যক্রম: ${toBengaliDigits(summary?.totalActivities ?? activities.length)}`}
            icon={<Activity className="h-5 w-5" />}
            tone="neutral"
          />
        </div>
      )}

      {/* Status Overview + Quick Actions */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-[#E8EAED] bg-white p-5 shadow-[0_1px_2px_rgba(23,32,42,0.04)] lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-bold text-[#17202A]">অনুদান স্ট্যাটাস ওভারভিউ</h2>
            <span className="text-xs font-medium text-[#687385]">
              মোট {toBengaliDigits(totalSubmitted)}টি অনুদান
            </span>
          </div>

          {totalSubmitted === 0 ? (
            <p className="py-6 text-center text-sm text-[#687385]">
              এখনো কোনো অনুদান জমা হয়নি।
            </p>
          ) : (
            <div className="space-y-4">
              <div className="flex h-3 w-full overflow-hidden rounded-full bg-[#F7F8FA]">
                <div
                  style={{ width: `${approvedPct}%` }}
                  className="bg-[#176B45] transition-all"
                  title={`Approved: ${approvedPct}%`}
                />
                <div
                  style={{ width: `${pendingPct}%` }}
                  className="bg-amber-400 transition-all"
                  title={`Pending: ${pendingPct}%`}
                />
                <div
                  style={{ width: `${rejectedPct}%` }}
                  className="bg-[#B42332] transition-all"
                  title={`Rejected: ${rejectedPct}%`}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-[#E8EAED] bg-[#F7F8FA] p-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#176B45]" />
                    <span className="text-xs font-semibold text-[#687385]">Approved</span>
                  </div>
                  <p className="mt-1 text-lg font-bold text-[#17202A]">
                    {toBengaliDigits(totalApproved)} ({toBengaliDigits(approvedPct)}%)
                  </p>
                </div>
                <div className="rounded-xl border border-[#E8EAED] bg-[#F7F8FA] p-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="text-xs font-semibold text-[#687385]">Pending</span>
                  </div>
                  <p className="mt-1 text-lg font-bold text-[#17202A]">
                    {toBengaliDigits(totalPending)} ({toBengaliDigits(pendingPct)}%)
                  </p>
                </div>
                <div className="rounded-xl border border-[#E8EAED] bg-[#F7F8FA] p-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#B42332]" />
                    <span className="text-xs font-semibold text-[#687385]">Rejected</span>
                  </div>
                  <p className="mt-1 text-lg font-bold text-[#17202A]">
                    {toBengaliDigits(totalRejected)} ({toBengaliDigits(rejectedPct)}%)
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-[#E8EAED] bg-white p-5 shadow-[0_1px_2px_rgba(23,32,42,0.04)]">
          <h2 className="mb-4 text-base font-bold text-[#17202A]">দ্রুত অ্যাকশন</h2>
          <div className="space-y-2.5">
            <Link
              href="/dashboard/donations"
              className="flex min-h-[44px] items-center justify-between rounded-xl border border-[#E8EAED] bg-[#F7F8FA] px-3.5 py-2.5 text-xs font-semibold text-[#17202A] transition hover:border-[#B42332]/40 hover:text-[#B42332]"
            >
              <span className="flex items-center gap-2">
                <HandCoins className="h-4 w-4 text-[#B42332]" />
                অনুদান যাচাই করুন
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/dashboard/donation-funds"
              className="flex min-h-[44px] items-center justify-between rounded-xl border border-[#E8EAED] bg-[#F7F8FA] px-3.5 py-2.5 text-xs font-semibold text-[#17202A] transition hover:border-[#176B45]/40 hover:text-[#176B45]"
            >
              <span className="flex items-center gap-2">
                <Plus className="h-4 w-4 text-[#176B45]" />
                তহবিল পরিচালনা করুন
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/dashboard/activities"
              className="flex min-h-[44px] items-center justify-between rounded-xl border border-[#E8EAED] bg-[#F7F8FA] px-3.5 py-2.5 text-xs font-semibold text-[#17202A] transition hover:border-[#B42332]/40 hover:text-[#B42332]"
            >
              <span className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-[#B42332]" />
                কার্যক্রম যুক্ত করুন
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/dashboard/hero"
              className="flex min-h-[44px] items-center justify-between rounded-xl border border-[#E8EAED] bg-[#F7F8FA] px-3.5 py-2.5 text-xs font-semibold text-[#17202A] transition hover:border-[#176B45]/40 hover:text-[#176B45]"
            >
              <span className="flex items-center gap-2">
                <Home className="h-4 w-4 text-[#176B45]" />
                হিরো সেকশন আপডেট
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Donation Activity */}
      <div className="rounded-2xl border border-[#E8EAED] bg-white p-5 shadow-[0_1px_2px_rgba(23,32,42,0.04)]">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="text-base font-bold text-[#17202A]">সাম্প্রতিক অনুদান কার্যক্রম</h2>
          <Link
            href="/dashboard/donations"
            className="text-xs font-semibold text-[#B42332] hover:underline"
          >
            সব দেখুন →
          </Link>
        </div>

        {donationsLoading ? (
          <LoadingSkeleton rows={4} />
        ) : recentDonations.length === 0 ? (
          <EmptyState
            title="কোনো সাম্প্রতিক অনুদান নেই"
            description="নতুন অনুদান জমা হলে এখানে প্রদর্শিত হবে।"
          />
        ) : (
          <>
            {/* Mobile Cards */}
            <div className="space-y-3 md:hidden">
              {recentDonations.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#E8EAED] bg-[#F7F8FA] p-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#17202A]">
                        {item.donorName || "নাম প্রকাশে অনিচ্ছুক"}
                      </p>
                      <p className="text-xs text-[#687385]">{item.donorMobile}</p>
                    </div>
                    {item.status === "APPROVED" ? (
                      <StatusBadge label="Approved" variant="success" />
                    ) : item.status === "REJECTED" ? (
                      <StatusBadge label="Rejected" variant="danger" />
                    ) : (
                      <StatusBadge label="Pending" variant="warning" />
                    )}
                  </div>
                  <div className="mt-2.5 flex items-center justify-between text-xs">
                    <span className="font-bold text-[#176B45]">
                      {formatBdt(Number(item.amount))}
                    </span>
                    <span className="font-mono text-[#687385]">{item.transactionId}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E8EAED] text-xs text-[#687385]">
                    <th className="py-3 pr-4 font-semibold">দাতা</th>
                    <th className="py-3 pr-4 font-semibold">তহবিল</th>
                    <th className="py-3 pr-4 font-semibold">পরিমাণ</th>
                    <th className="py-3 pr-4 font-semibold">TrxID</th>
                    <th className="py-3 pr-4 font-semibold">অবস্থা</th>
                    <th className="py-3 font-semibold">তারিখ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8EAED]/70">
                  {recentDonations.map((item) => (
                    <tr key={item.id} className="hover:bg-[#F7F8FA]/60">
                      <td className="py-3 pr-4">
                        <p className="font-semibold text-[#17202A]">
                          {item.donorName || "নাম প্রকাশে অনিচ্ছুক"}
                        </p>
                        <p className="text-xs text-[#687385]">{item.donorMobile}</p>
                      </td>
                      <td className="py-3 pr-4 text-xs text-[#687385]">
                        {item.fundTitle || "সাধারণ তহবিল"}
                      </td>
                      <td className="py-3 pr-4 font-bold text-[#176B45]">
                        {formatBdt(Number(item.amount))}
                      </td>
                      <td className="py-3 pr-4 font-mono text-xs text-[#17202A]">
                        {item.transactionId}
                      </td>
                      <td className="py-3 pr-4">
                        {item.status === "APPROVED" ? (
                          <StatusBadge label="Approved" variant="success" />
                        ) : item.status === "REJECTED" ? (
                          <StatusBadge label="Rejected" variant="danger" />
                        ) : (
                          <StatusBadge label="Pending" variant="warning" />
                        )}
                      </td>
                      <td className="py-3 text-xs text-[#687385]">
                        {formatBengaliDate(item.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
