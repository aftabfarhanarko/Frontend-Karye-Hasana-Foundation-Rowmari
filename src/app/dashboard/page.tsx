"use client";

import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  HandCoins,
  Wallet,
  XCircle,
} from "lucide-react";
import { MOCK_MONTHLY_DONATION_TRENDS } from "@/app/dashboard/_mock-data/dashboard.mock";
import { useDashboardDataStore } from "@/app/dashboard/_stores/dashboard-data.store";
import { formatBdt, formatBengaliDate, toBengaliDigits } from "@/lib/utils/format";
import { PageHeader } from "@/app/dashboard/_components/shared/PageHeader";
import { StatisticsCard } from "@/app/dashboard/_components/shared/StatisticsCard";
import { StatusBadge } from "@/app/dashboard/_components/shared/StatusBadge";
import { DataTable, type DataTableColumn } from "@/app/dashboard/_components/tables/DataTable";
import { OverviewCharts } from "@/app/dashboard/_components/charts/OverviewCharts";
import { Button } from "@/components/ui/Button";
import type { AdminDonationRecord } from "@/app/dashboard/_types/donation.types";
import type {
  DonationStatusDistributionPoint,
  FundPerformancePoint,
} from "@/app/dashboard/_types/dashboard.types";

export default function DashboardOverviewPage() {
  const donations = useDashboardDataStore((s) => s.donations);
  const funds = useDashboardDataStore((s) => s.funds);
  const activities = useDashboardDataStore((s) => s.activities);
  const advisors = useDashboardDataStore((s) => s.advisors);
  const stories = useDashboardDataStore((s) => s.stories);

  const approvedDonations = donations.filter((d) => d.status === "APPROVED");
  const pendingDonations = donations.filter((d) => d.status === "PENDING");
  const rejectedDonations = donations.filter((d) => d.status === "REJECTED");

  const verifiedTotalAmount = approvedDonations.reduce((sum, item) => sum + item.amount, 0);

  const statusDistribution: DonationStatusDistributionPoint[] = [
    {
      name: "Approved",
      status: "APPROVED",
      count: approvedDonations.length,
      amount: approvedDonations.reduce((s, d) => s + d.amount, 0),
      color: "#078747",
    },
    {
      name: "Pending",
      status: "PENDING",
      count: pendingDonations.length,
      amount: pendingDonations.reduce((s, d) => s + d.amount, 0),
      color: "#E6B85C",
    },
    {
      name: "Rejected",
      status: "REJECTED",
      count: rejectedDonations.length,
      amount: rejectedDonations.reduce((s, d) => s + d.amount, 0),
      color: "#DC2626",
    },
  ];

  const fundPerformance: FundPerformancePoint[] = funds.slice(0, 5).map((fund) => ({
    fundName: fund.nameBn,
    shortName:
      fund.nameBn.length > 18 ? `${fund.nameBn.slice(0, 18)}…` : fund.nameBn,
    collectedAmount: fund.raisedAmount,
    targetAmount: fund.donationTarget ?? 0,
  }));

  const recentDonations = [...donations]
    .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))
    .slice(0, 6);

  const recentActivities = [...activities]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 4);

  const recentColumns: DataTableColumn<AdminDonationRecord>[] = [
    {
      key: "donorName",
      header: "Donor Name",
      render: (row) => (
        <div>
          <p className="font-bold text-[#202923]">{row.donorName}</p>
          <p className="font-mono text-[11px] text-[#68746C]">{row.referenceCode}</p>
        </div>
      ),
    },
    {
      key: "donationFundTitle",
      header: "Donation Fund",
      render: (row) => (
        <span className="line-clamp-1 max-w-[190px] text-xs font-medium text-[#35453C]">
          {row.donationFundTitle}
        </span>
      ),
    },
    {
      key: "mobileNumber",
      header: "Mobile Number",
      render: (row) => <span className="font-mono text-xs">{row.mobileNumber}</span>,
    },
    {
      key: "amount",
      header: "Amount",
      align: "right",
      render: (row) => (
        <span className="font-extrabold tabular-nums text-[#078747]">
          {formatBdt(row.amount)}
        </span>
      ),
    },
    {
      key: "paymentMethodName",
      header: "Method",
      render: (row) => <span className="text-xs font-semibold">{row.paymentMethodName}</span>,
    },
    {
      key: "transactionId",
      header: "Transaction ID",
      render: (row) => (
        <span className="rounded bg-[#F8FAF8] px-2 py-0.5 font-mono text-xs text-[#202923]">
          {row.transactionId}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: "submittedAt",
      header: "Date",
      render: (row) => (
        <span className="text-xs text-[#68746C]">
          {formatBengaliDate(row.submittedAt) ?? row.submittedAt}
        </span>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      align: "right",
      render: () => (
        <Link
          href="/dashboard/donations"
          className="inline-flex items-center gap-1 rounded-md border border-[#DCE5DF] bg-white px-2.5 py-1 text-xs font-semibold text-[#078747] hover:bg-[#DCF2E4]/40"
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          <span>পর্যালোচনা</span>
        </Link>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard Overview"
        description="কর্জে হাসানা ফাউন্ডেশন রৌমারীর সার্বিক কার্যক্রম, অনুদান প্রবাহ ও কনটেন্ট ব্যবস্থাপনার তাৎক্ষণিক সারসংক্ষেপ।"
        badgeText="Mock Demo Data"
        actions={
          <Button asChild variant="primary" size="sm">
            <Link href="/dashboard/donations">
              <HandCoins className="h-4 w-4" aria-hidden="true" />
              <span>অনুদান যাচাই করুন</span>
            </Link>
          </Button>
        }
      />

      {/* 8 Required Statistics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatisticsCard
          label="Total Donations Received"
          value={toBengaliDigits(donations.length)}
          sublabel="সর্বমোট জমাকৃত আবেদন"
          icon={HandCoins}
          tone="green"
        />
        <StatisticsCard
          label="Approved Donations"
          value={`${toBengaliDigits(approvedDonations.length)} (${formatBdt(verifiedTotalAmount)})`}
          sublabel="যাচাইকৃত মোট অনুদান"
          icon={CheckCircle2}
          tone="green"
        />
        <StatisticsCard
          label="Pending Donations"
          value={toBengaliDigits(pendingDonations.length)}
          sublabel="অ্যাডমিন অনুমোদনের অপেক্ষায়"
          icon={Clock}
          tone="amber"
        />
        <StatisticsCard
          label="Rejected Donations"
          value={toBengaliDigits(rejectedDonations.length)}
          sublabel="যাচাইয়ে বাতিলকৃত আবেদন"
          icon={XCircle}
          tone="red"
        />
        <StatisticsCard
          label="Total Donation Funds"
          value={toBengaliDigits(funds.length)}
          sublabel={`${toBengaliDigits(funds.filter((f) => f.isFeatured).length)} টি হোমপেজ ফিচার্ড`}
          icon={Wallet}
          tone="green"
        />
        <StatisticsCard
          label="Total Activities"
          value={toBengaliDigits(activities.length)}
          sublabel={`${toBengaliDigits(activities.filter((a) => a.activityStatus === "ONGOING").length)} টি চলমান কার্যক্রম`}
          icon={Activity}
          tone="neutral"
        />
        <StatisticsCard
          label="Total Advisors"
          value={toBengaliDigits(advisors.length)}
          sublabel={`${toBengaliDigits(advisors.filter((a) => a.isActive).length)} জন সক্রিয় উপদেষ্টা`}
          icon={Award}
          tone="neutral"
        />
        <StatisticsCard
          label="Beneficiary Stories"
          value={toBengaliDigits(stories.length)}
          sublabel={`${toBengaliDigits(stories.filter((s) => s.isPublished).length)} টি প্রকাশিত গল্প`}
          icon={BookOpen}
          tone="green"
        />
      </div>

      {/* 4 Interactive Recharts Visualizations */}
      <OverviewCharts
        monthlyTrends={MOCK_MONTHLY_DONATION_TRENDS}
        statusDistribution={statusDistribution}
        fundPerformance={fundPerformance}
      />

      {/* Recent Donations Table */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-extrabold text-[#202923]">Recent Donations</h2>
            <p className="text-xs text-[#68746C]">
              সাম্প্রতিক অনুদান দাখিলসমূহ — বিস্তারিত যাচাইয়ের জন্য সবগুলো দেখুন
            </p>
          </div>
          <Button asChild variant="outlineGreen" size="sm">
            <Link href="/dashboard/donations">
              <span>View All</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <DataTable
          data={recentDonations}
          columns={recentColumns}
          keyExtractor={(row) => row.id}
        />
      </section>

      {/* Recent Activities */}
      <section className="rounded-xl border border-[#DCE5DF] bg-white p-5 shadow-2xs">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-extrabold text-[#202923]">Recent Activities</h2>
            <p className="text-xs text-[#68746C]">
              সম্প্রতি যুক্ত বা হালনাগাদ করা ফাউন্ডেশনের মানবিক কার্যক্রম
            </p>
          </div>
          <Link
            href="/dashboard/activities"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#078747] hover:underline"
          >
            <span>সব কার্যক্রম ব্যবস্থাপনা</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {recentActivities.map((act) => (
            <div
              key={act.id}
              className="flex flex-col justify-between gap-3 rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] p-4 sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={act.activityStatus} />
                  <span className="text-xs text-[#68746C]">
                    শুরু: {formatBengaliDate(act.startDate) ?? act.startDate}
                  </span>
                </div>
                <h3 className="mt-1.5 truncate text-sm font-bold text-[#202923]">
                  {act.titleBn}
                </h3>
                {act.location ? (
                  <p className="mt-0.5 text-xs text-[#68746C]">{act.location}</p>
                ) : null}
              </div>

              <Button asChild variant="outline" size="sm" className="shrink-0 bg-white">
                <Link href="/dashboard/activities">সম্পাদনা</Link>
              </Button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
