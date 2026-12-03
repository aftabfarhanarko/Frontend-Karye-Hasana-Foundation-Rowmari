"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useHasMounted } from "@/hooks/use-has-mounted";
import { formatBdt } from "@/lib/utils/format";
import { EmptyState } from "@/app/dashboard/_components/shared/EmptyState";
import type {
  DonationStatusDistributionPoint,
  FundPerformancePoint,
  MonthlyDonationTrendPoint,
} from "@/app/dashboard/_types/dashboard.types";

interface OverviewChartsProps {
  monthlyTrends: MonthlyDonationTrendPoint[];
  statusDistribution: DonationStatusDistributionPoint[];
  fundPerformance: FundPerformancePoint[];
}

function ChartCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-[#DCE5DF] bg-white p-5 shadow-2xs">
      <div className="mb-4">
        <h2 className="text-base font-extrabold text-[#202923]">{title}</h2>
        <p className="mt-0.5 text-xs text-[#68746C]">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}

export function OverviewCharts({
  monthlyTrends,
  statusDistribution,
  fundPerformance,
}: OverviewChartsProps) {
  const mounted = useHasMounted();

  if (!mounted) {
    return (
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="h-[340px] animate-pulse rounded-xl border border-[#DCE5DF] bg-white p-5"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      {/* 1. Donation Overview Chart (Amount + Count Combined) */}
      <ChartCard
        title="Donation Overview Chart"
        subtitle="মাসভিত্তিক অনুমোদিত অর্থ ও মোট জমাকৃত অনুদানের সংখ্যা"
      >
        {monthlyTrends.length === 0 ? (
          <EmptyState title="চার্টের কোনো ডেটা নেই" />
        ) : (
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={monthlyTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ECF2EE" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#68746C" }} />
                <YAxis
                  yAxisId="left"
                  tick={{ fontSize: 11, fill: "#68746C" }}
                  tickFormatter={(v: number) => `${Math.round(v / 1000)}k`}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  tick={{ fontSize: 11, fill: "#68746C" }}
                />
                <Tooltip
                  formatter={(value, name) => [
                    name === "অনুমোদিত (৳)" ? formatBdt(Number(value)) : `${value} টি`,
                    String(name),
                  ]}
                  contentStyle={{
                    borderRadius: "10px",
                    borderColor: "#DCE5DF",
                    fontSize: "12px",
                  }}
                />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                <Bar
                  yAxisId="left"
                  dataKey="approvedAmount"
                  name="অনুমোদিত (৳)"
                  fill="#078747"
                  radius={[4, 4, 0, 0]}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="donationCount"
                  name="জমা সংখ্যা"
                  stroke="#E6B85C"
                  strokeWidth={2.5}
                  dot={{ r: 3.5 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        )}
      </ChartCard>

      {/* 2. Monthly Donation Trends */}
      <ChartCard
        title="Monthly Donation Trends"
        subtitle="অনুমোদিত বনাম অপেক্ষমাণ অনুদানের মাসিক প্রবণতা"
      >
        {monthlyTrends.length === 0 ? (
          <EmptyState title="মাসিক প্রবণতা ডেটা নেই" />
        ) : (
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyTrends}>
                <defs>
                  <linearGradient id="kjfrGreenGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#078747" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#078747" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="kjfrAmberGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#E6B85C" stopOpacity={0.32} />
                    <stop offset="95%" stopColor="#E6B85C" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ECF2EE" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#68746C" }} />
                <YAxis
                  tick={{ fontSize: 11, fill: "#68746C" }}
                  tickFormatter={(v: number) => `${Math.round(v / 1000)}k`}
                />
                <Tooltip
                  formatter={(value) => formatBdt(Number(value))}
                  contentStyle={{
                    borderRadius: "10px",
                    borderColor: "#DCE5DF",
                    fontSize: "12px",
                  }}
                />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                <Area
                  type="monotone"
                  dataKey="approvedAmount"
                  name="অনুমোদিত অনুদান"
                  stroke="#078747"
                  strokeWidth={2}
                  fill="url(#kjfrGreenGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="pendingAmount"
                  name="যাচাই অপেক্ষমাণ"
                  stroke="#D99B26"
                  strokeWidth={2}
                  fill="url(#kjfrAmberGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </ChartCard>

      {/* 3. Donation Status Distribution */}
      <ChartCard
        title="Donation Status Distribution"
        subtitle="APPROVED, PENDING ও REJECTED অনুদানের অনুপাত"
      >
        {statusDistribution.every((item) => item.count === 0) ? (
          <EmptyState title="কোনো অনুদান রেকর্ড নেই" />
        ) : (
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusDistribution}
                  dataKey="count"
                  nameKey="name"
                  cx="50%"
                  cy="46%"
                  innerRadius={56}
                  outerRadius={88}
                  paddingAngle={3}
                >
                  {statusDistribution.map((entry) => (
                    <Cell key={entry.status} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, _name, item) => [
                    `${value} টি (${formatBdt((item?.payload as DonationStatusDistributionPoint)?.amount ?? 0)})`,
                    (item?.payload as DonationStatusDistributionPoint)?.name ?? "",
                  ]}
                  contentStyle={{
                    borderRadius: "10px",
                    borderColor: "#DCE5DF",
                    fontSize: "12px",
                  }}
                />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </ChartCard>

      {/* 4. Donation Fund Performance */}
      <ChartCard
        title="Donation Fund Performance"
        subtitle="তহবিল-ভিত্তিক সংগৃহীত অর্থ বনাম নির্ধারিত লক্ষ্যমাত্রা"
      >
        {fundPerformance.length === 0 ? (
          <EmptyState title="তহবিল পারফরম্যান্স ডেটা নেই" />
        ) : (
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={fundPerformance} layout="vertical" margin={{ left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ECF2EE" />
                <XAxis
                  type="number"
                  tick={{ fontSize: 11, fill: "#68746C" }}
                  tickFormatter={(v: number) => `${Math.round(v / 100000)}L`}
                />
                <YAxis
                  type="category"
                  dataKey="shortName"
                  width={110}
                  tick={{ fontSize: 11, fill: "#202923" }}
                />
                <Tooltip
                  formatter={(value) => formatBdt(Number(value))}
                  contentStyle={{
                    borderRadius: "10px",
                    borderColor: "#DCE5DF",
                    fontSize: "12px",
                  }}
                />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                <Bar
                  dataKey="collectedAmount"
                  name="সংগৃহীত"
                  fill="#078747"
                  radius={[0, 4, 4, 0]}
                />
                <Bar
                  dataKey="targetAmount"
                  name="লক্ষ্যমাত্রা"
                  fill="#DCE5DF"
                  radius={[0, 4, 4, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </ChartCard>
    </div>
  );
}
