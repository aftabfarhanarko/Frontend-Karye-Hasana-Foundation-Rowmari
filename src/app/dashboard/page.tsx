"use client";

import Link from "next/link";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  HandCoins,
  HeartHandshake,
  Home,
  Megaphone,
  Plus,
  Users,
  Wallet,
} from "lucide-react";
import {
  DataTable,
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
  useGetAdminDonorsQuery,
  useGetAdminFinancialReportsQuery,
  useGetAdminFundsQuery,
  useGetAdminMeQuery,
  useGetAdminNoticesQuery,
  useGetAdminQardApplicationsQuery,
  useGetDashboardSummaryQuery,
} from "@/store/redux/kjfrApi";
import { formatBdt, formatBengaliDate, toBengaliDigits } from "@/lib/utils/format";

export default function DashboardOverviewPage() {
  const { data: admin } = useGetAdminMeQuery();
  const {
    data: summary,
    isLoading: summaryLoading,
    isError: summaryError,
    refetch: refetchSummary,
  } = useGetDashboardSummaryQuery();
  const { data: donations = [], isLoading: donationsLoading } = useGetAdminDonationsQuery();
  const { data: qardApps = [] } = useGetAdminQardApplicationsQuery();
  const { data: funds = [] } = useGetAdminFundsQuery();
  const { data: donors = [] } = useGetAdminDonorsQuery();
  const { data: activities = [] } = useGetAdminActivitiesQuery();
  const { data: notices = [] } = useGetAdminNoticesQuery();
  const { data: financialEntries = [] } = useGetAdminFinancialReportsQuery();

  const verifiedAmount = Number(summary?.totalVerifiedDonationAmount ?? 0);
  const totalSubmitted = summary?.totalDonationsSubmitted ?? donations.length;
  const totalApproved =
    summary?.totalApprovedDonations ?? donations.filter((d) => d.status === "APPROVED").length;
  const totalPending =
    summary?.totalPendingDonations ?? donations.filter((d) => d.status === "PENDING").length;
  const totalRejected =
    summary?.totalRejectedDonations ?? donations.filter((d) => d.status === "REJECTED").length;

  const pendingQardCount = qardApps.filter((q) => q.status === "PENDING").length;
  const activeFundsCount =
    funds.length > 0
      ? funds.filter((f) => f.isActive).length
      : (summary?.totalDonationFunds ?? 0);

  const totalIncome = financialEntries
    .filter((e) => e.type === "income")
    .reduce((sum, e) => sum + Number(e.amount), 0);
  const totalExpense = financialEntries
    .filter((e) => e.type === "expense")
    .reduce((sum, e) => sum + Number(e.amount), 0);
  const financialTotal = Math.max(1, totalIncome + totalExpense);
  const incomePct = Math.round((totalIncome / financialTotal) * 100);

  const safeTotal = Math.max(1, totalSubmitted);
  const approvedPct = Math.round((totalApproved / safeTotal) * 100);
  const pendingPct = Math.round((totalPending / safeTotal) * 100);
  const rejectedPct = Math.max(0, 100 - approvedPct - pendingPct);

  const recentDonations = [...donations]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 5);
  const recentQard = [...qardApps]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 4);
  const recentActivities = activities.slice(0, 3);
  const recentNotices = notices.slice(0, 3);

  if (summaryError) {
    return (
      <div>
        <PageHeader
          breadcrumb={[{ label: "ওভারভিউ" }]}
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
        breadcrumb={[{ label: "ওভারভিউ" }]}
        title="ড্যাশবোর্ড ওভারভিউ"
        description={`স্বাগতম${admin?.fullName ? `, ${admin.fullName}` : ""} — অনুদান যাচাই, কর্জে হাসানা তহবিল এবং প্রাতিষ্ঠানিক কার্যক্রমের লাইভ সারসংক্ষেপ।`}
        action={
          <Link
            href="/dashboard/donations"
            className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-[10px] bg-[#780107] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#5D0105]"
          >
            <HandCoins className="h-4 w-4" />
            <span>অনুদান যাচাই করুন</span>
          </Link>
        }
      />

      {/* 6 Minimal White Statistic Cards */}
      {summaryLoading ? (
        <LoadingSkeleton rows={3} />
      ) : (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard
            label="মোট অনুদান"
            value={toBengaliDigits(totalSubmitted)}
            sublabel={`যাচাইকৃত মোট অর্থ: ${formatBdt(verifiedAmount)}`}
            icon={<Wallet className="h-4.5 w-4.5" />}
            tone="red"
          />
          <StatCard
            label="অপেক্ষমাণ অনুদান যাচাই"
            value={toBengaliDigits(totalPending)}
            sublabel={`অনুমোদিত: ${toBengaliDigits(totalApproved)}টি • বাতিল: ${toBengaliDigits(totalRejected)}টি`}
            icon={<Clock className="h-4.5 w-4.5" />}
            tone="amber"
          />
          <StatCard
            label="মোট কর্জে হাসানা আবেদন"
            value={toBengaliDigits(qardApps.length)}
            sublabel={`পর্যালোচনাধীন আবেদন: ${toBengaliDigits(pendingQardCount)}টি`}
            icon={<FileSpreadsheet className="h-4.5 w-4.5" />}
            tone="info"
          />
          <StatCard
            label="সক্রিয় অনুদান তহবিল"
            value={toBengaliDigits(activeFundsCount)}
            sublabel={`মোট তহবিল: ${toBengaliDigits(summary?.totalDonationFunds ?? funds.length)}টি`}
            icon={<HeartHandshake className="h-4.5 w-4.5" />}
            tone="green"
          />
          <StatCard
            label="নিবন্ধিত দানকারী সদস্য"
            value={toBengaliDigits(donors.length)}
            sublabel={`প্রকাশিত: ${toBengaliDigits(donors.filter((d) => d.isPublished).length)} জন`}
            icon={<Users className="h-4.5 w-4.5" />}
            tone="neutral"
          />
          <StatCard
            label="কার্যক্রম ও নোটিশ"
            value={toBengaliDigits(summary?.totalActivities ?? activities.length)}
            sublabel={`সক্রিয় নোটিশ: ${toBengaliDigits(notices.length)}টি`}
            icon={<Activity className="h-4.5 w-4.5" />}
            tone="neutral"
          />
        </div>
      )}

      {/* Financial Summary & Status Distribution + Quick Actions */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-[12px] border border-[#E8ECE8] bg-white p-5 lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8ECE8] pb-3.5">
            <div>
              <h2 className="text-[16px] font-semibold text-[#202923]">
                অনুদান যাচাই ও আর্থিক প্রবাহ
              </h2>
              <p className="text-[12px] text-[#69736D]">
                আবেদন স্ট্যাটাস ও আয়-ব্যয়ের আনুপাতিক চিত্র
              </p>
            </div>
            <Link
              href="/dashboard/financial-reports"
              className="text-[12px] font-semibold text-[#780107] hover:underline"
            >
              পূর্ণ প্রতিবেদন →
            </Link>
          </div>

          <div className="mt-4 space-y-5">
            {/* Donation verification distribution bar */}
            <div>
              <div className="mb-2 flex items-center justify-between text-[12px]">
                <span className="font-medium text-[#202923]">অনুদান যাচাই বিন্যাস</span>
                <span className="text-[#69736D]">মোট {toBengaliDigits(totalSubmitted)}টি</span>
              </div>
              {totalSubmitted === 0 ? (
                <p className="rounded-[10px] bg-[#F8F9F7] px-3 py-2 text-[12px] text-[#69736D]">
                  এখনো কোনো অনুদান জমা হয়নি।
                </p>
              ) : (
                <>
                  <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[#F5F7F4]">
                    <div
                      style={{ width: `${approvedPct}%` }}
                      className="bg-[#028D47] transition-all"
                      title={`Approved: ${approvedPct}%`}
                    />
                    <div
                      style={{ width: `${pendingPct}%` }}
                      className="bg-amber-500 transition-all"
                      title={`Pending: ${pendingPct}%`}
                    />
                    <div
                      style={{ width: `${rejectedPct}%` }}
                      className="bg-[#780107] transition-all"
                      title={`Rejected: ${rejectedPct}%`}
                    />
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2.5">
                    <div className="rounded-[10px] border border-[#E8ECE8] bg-[#F8F9F7] px-3 py-2.5">
                      <div className="flex items-center gap-1.5 text-[11.5px] text-[#69736D]">
                        <span className="h-2 w-2 rounded-full bg-[#028D47]" />
                        <span>অনুমোদিত</span>
                      </div>
                      <p className="mt-1 text-[15px] font-semibold tabular-nums text-[#202923]">
                        {toBengaliDigits(totalApproved)} ({toBengaliDigits(approvedPct)}%)
                      </p>
                    </div>
                    <div className="rounded-[10px] border border-[#E8ECE8] bg-[#F8F9F7] px-3 py-2.5">
                      <div className="flex items-center gap-1.5 text-[11.5px] text-[#69736D]">
                        <span className="h-2 w-2 rounded-full bg-amber-500" />
                        <span>অপেক্ষমাণ</span>
                      </div>
                      <p className="mt-1 text-[15px] font-semibold tabular-nums text-[#202923]">
                        {toBengaliDigits(totalPending)} ({toBengaliDigits(pendingPct)}%)
                      </p>
                    </div>
                    <div className="rounded-[10px] border border-[#E8ECE8] bg-[#F8F9F7] px-3 py-2.5">
                      <div className="flex items-center gap-1.5 text-[11.5px] text-[#69736D]">
                        <span className="h-2 w-2 rounded-full bg-[#780107]" />
                        <span>বাতিল</span>
                      </div>
                      <p className="mt-1 text-[15px] font-semibold tabular-nums text-[#202923]">
                        {toBengaliDigits(totalRejected)} ({toBengaliDigits(rejectedPct)}%)
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Income vs Expense summary bar */}
            <div className="border-t border-[#E8ECE8] pt-4">
              <div className="mb-2 flex items-center justify-between text-[12px]">
                <span className="font-medium text-[#202923]">আয় বনাম ব্যয় (হিসাব খতিয়ান)</span>
                <span className="font-semibold tabular-nums text-[#202923]">
                  নিট স্থিতি: {formatBdt(totalIncome - totalExpense)}
                </span>
              </div>
              <div className="flex h-2 w-full overflow-hidden rounded-full bg-[#F5F7F4]">
                <div style={{ width: `${incomePct}%` }} className="bg-[#028D47]" />
                <div
                  style={{ width: `${Math.max(0, 100 - incomePct)}%` }}
                  className="bg-[#780107]"
                />
              </div>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[12px]">
                <span className="font-medium text-[#028D47]">
                  মোট আয়: <strong className="tabular-nums">{formatBdt(totalIncome)}</strong>
                </span>
                <span className="font-medium text-[#780107]">
                  মোট ব্যয়: <strong className="tabular-nums">{formatBdt(totalExpense)}</strong>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="rounded-[12px] border border-[#E8ECE8] bg-white p-5">
          <h2 className="border-b border-[#E8ECE8] pb-3.5 text-[16px] font-semibold text-[#202923]">
            দ্রুত অ্যাকশন
          </h2>
          <div className="mt-3.5 space-y-2">
            {[
              {
                href: "/dashboard/donations",
                label: "অনুদান যাচাই করুন",
                icon: HandCoins,
                tone: "text-[#780107]",
              },
              {
                href: "/dashboard/qard-applications",
                label: "কর্জে হাসানা আবেদন",
                icon: FileSpreadsheet,
                tone: "text-[#028D47]",
              },
              {
                href: "/dashboard/donation-funds",
                label: "তহবিল পরিচালনা",
                icon: Plus,
                tone: "text-[#028D47]",
              },
              {
                href: "/dashboard/activities",
                label: "কার্যক্রম যুক্ত করুন",
                icon: Activity,
                tone: "text-[#780107]",
              },
              {
                href: "/dashboard/hero",
                label: "হিরো সেকশন আপডেট",
                icon: Home,
                tone: "text-[#202923]",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex min-h-[40px] items-center justify-between rounded-[10px] border border-[#E8ECE8] bg-[#F8F9F7]/70 px-3 py-2 text-[12.5px] font-semibold text-[#202923] transition-colors hover:border-[#780107]/35 hover:bg-white hover:text-[#780107]"
                >
                  <span className="flex items-center gap-2">
                    <Icon className={`h-4 w-4 ${item.tone}`} />
                    <span>{item.label}</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#929A94]" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Donation Activity */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-[17px] font-semibold text-[#202923]">সাম্প্রতিক অনুদান কার্যক্রম</h2>
          <Link
            href="/dashboard/donations"
            className="text-[12.5px] font-semibold text-[#780107] hover:underline"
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
            <div className="space-y-2.5 md:hidden">
              {recentDonations.map((item) => (
                <div
                  key={item.id}
                  className="rounded-[12px] border border-[#E8ECE8] bg-white p-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-[13.5px] font-semibold text-[#202923]">
                        {item.donorName || "নাম প্রকাশে অনিচ্ছুক"}
                      </p>
                      <p className="text-[12px] text-[#69736D]">{item.donorMobile}</p>
                    </div>
                    <StatusBadge
                      label={
                        item.status === "APPROVED"
                          ? "Approved"
                          : item.status === "REJECTED"
                            ? "Rejected"
                            : "Pending"
                      }
                      variant={
                        item.status === "APPROVED"
                          ? "success"
                          : item.status === "REJECTED"
                            ? "danger"
                            : "warning"
                      }
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between border-t border-[#E8ECE8] pt-2 text-[12px]">
                    <span className="font-semibold tabular-nums text-[#028D47]">
                      {formatBdt(Number(item.amount))}
                    </span>
                    <span className="font-mono text-[#69736D]">{item.transactionId}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="hidden md:block">
              <DataTable>
                <thead>
                  <tr className="border-b border-[#E8ECE8] bg-[#F7F8F6] text-[12px] font-semibold text-[#69736D]">
                    <th className="px-4 py-3">দাতা</th>
                    <th className="px-4 py-3">তহবিল</th>
                    <th className="px-4 py-3">পরিমাণ</th>
                    <th className="px-4 py-3">TrxID</th>
                    <th className="px-4 py-3">অবস্থা</th>
                    <th className="px-4 py-3">তারিখ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8ECE8]">
                  {recentDonations.map((item) => (
                    <tr key={item.id} className="transition-colors hover:bg-[#F5F7F4]">
                      <td className="px-4 py-3">
                        <p className="font-semibold text-[#202923]">
                          {item.donorName || "নাম প্রকাশে অনিচ্ছুক"}
                        </p>
                        <p className="text-[12px] text-[#69736D]">{item.donorMobile}</p>
                      </td>
                      <td className="px-4 py-3 text-[12.5px] text-[#69736D]">
                        {item.fundTitle || "সাধারণ তহবিল"}
                      </td>
                      <td className="px-4 py-3 font-semibold tabular-nums text-[#028D47]">
                        {formatBdt(Number(item.amount))}
                      </td>
                      <td className="px-4 py-3 font-mono text-[12px] text-[#202923]">
                        {item.transactionId}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge
                          label={
                            item.status === "APPROVED"
                              ? "Approved"
                              : item.status === "REJECTED"
                                ? "Rejected"
                                : "Pending"
                          }
                          variant={
                            item.status === "APPROVED"
                              ? "success"
                              : item.status === "REJECTED"
                                ? "danger"
                                : "warning"
                          }
                        />
                      </td>
                      <td className="px-4 py-3 text-[12px] text-[#69736D]">
                        {formatBengaliDate(item.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </DataTable>
            </div>
          </>
        )}
      </div>

      {/* Bottom 2 Columns: Recent Qard Applications + Recent Activities & Notices */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-[12px] border border-[#E8ECE8] bg-white p-5">
          <div className="mb-3.5 flex items-center justify-between border-b border-[#E8ECE8] pb-3">
            <h2 className="text-[15px] font-semibold text-[#202923]">সাম্প্রতিক কর্জে হাসানা আবেদন</h2>
            <Link
              href="/dashboard/qard-applications"
              className="text-[12px] font-semibold text-[#780107] hover:underline"
            >
              সব দেখুন →
            </Link>
          </div>
          {recentQard.length === 0 ? (
            <p className="py-6 text-center text-[12.5px] text-[#69736D]">
              কোনো সাম্প্রতিক আবেদন নেই।
            </p>
          ) : (
            <ul className="divide-y divide-[#E8ECE8]">
              {recentQard.map((q) => (
                <li key={q.id} className="flex items-center justify-between gap-3 py-2.5">
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-semibold text-[#202923]">
                      {q.applicantName}
                    </p>
                    <p className="truncate text-[11.5px] text-[#69736D]">
                      {q.purposeCategory} • {formatBdt(Number(q.requestedAmount))}
                    </p>
                  </div>
                  <StatusBadge
                    label={
                      q.status === "APPROVED"
                        ? "Approved"
                        : q.status === "REJECTED"
                          ? "Rejected"
                          : "Pending"
                    }
                    variant={
                      q.status === "APPROVED"
                        ? "success"
                        : q.status === "REJECTED"
                          ? "danger"
                          : "warning"
                    }
                  />
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-[12px] border border-[#E8ECE8] bg-white p-5">
          <div className="mb-3.5 flex items-center justify-between border-b border-[#E8ECE8] pb-3">
            <h2 className="text-[15px] font-semibold text-[#202923]">সাম্প্রতিক কার্যক্রম ও নোটিশ</h2>
            <Link
              href="/dashboard/notices"
              className="text-[12px] font-semibold text-[#780107] hover:underline"
            >
              নোটিশ বোর্ড →
            </Link>
          </div>
          {recentActivities.length === 0 && recentNotices.length === 0 ? (
            <p className="py-6 text-center text-[12.5px] text-[#69736D]">
              কোনো সাম্প্রতিক কার্যক্রম বা নোটিশ নেই।
            </p>
          ) : (
            <ul className="divide-y divide-[#E8ECE8]">
              {recentActivities.map((act) => (
                <li key={act.id} className="flex items-center justify-between gap-3 py-2.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#028D47]" />
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-medium text-[#202923]">{act.title}</p>
                      <p className="text-[11px] text-[#69736D]">কার্যক্রম • {act.location || "রৌমারী"}</p>
                    </div>
                  </div>
                  <StatusBadge
                    label={act.isPublished ? "Published" : "Draft"}
                    variant={act.isPublished ? "success" : "neutral"}
                  />
                </li>
              ))}
              {recentNotices.map((notice) => (
                <li key={notice.id} className="flex items-center justify-between gap-3 py-2.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Megaphone className="h-4 w-4 shrink-0 text-[#780107]" />
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-medium text-[#202923]">
                        {notice.title}
                      </p>
                      <p className="text-[11px] text-[#69736D]">নোটিশ • {notice.category}</p>
                    </div>
                  </div>
                  <StatusBadge
                    label={notice.isPublished ? "Published" : "Draft"}
                    variant={notice.isPublished ? "info" : "neutral"}
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
