"use client";

import { useMemo, useState } from "react";
import { Activity, MonitorSmartphone, ShieldCheck, Trash2 } from "lucide-react";
import {
  ConfirmationDialog,
  DangerButton,
  DataTable,
  EmptyState,
  ErrorState,
  LoadingSkeleton,
  PageHeader,
  PaginationBar,
  SearchInput,
  StatCard,
  StatusBadge,
  TableToolbar,
} from "@/components/dashboard/AdminUi";
import type { AdminSession } from "@/lib/api/admin";
import {
  useGetAdminAuditLogsQuery,
  useGetAdminSessionsQuery,
  useRevokeAdminSessionMutation,
} from "@/store/redux/kjfrApi";
import { useAdminStore } from "@/store/use-admin-store";
import { formatBengaliDate, toBengaliDigits } from "@/lib/utils/format";

const PAGE_SIZE = 10;

export default function DashboardSecurityPage() {
  const {
    data: sessions = [],
    isLoading: sessionsLoading,
    isError: sessionsError,
    refetch: refetchSessions,
  } = useGetAdminSessionsQuery();
  const {
    data: auditRes,
    isLoading: logsLoading,
    isError: logsError,
    refetch: refetchLogs,
  } = useGetAdminAuditLogsQuery({ limit: 50 });
  const [revokeSession, { isLoading: revoking }] = useRevokeAdminSessionMutation();
  const pushToast = useAdminStore((s) => s.pushToast);

  const [revokeTarget, setRevokeTarget] = useState<AdminSession | null>(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const totalLogs = auditRes?.items?.length ?? 0;

  const filteredLogs = useMemo(() => {
    const items = auditRes?.items ?? [];
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (log) =>
        log.action.toLowerCase().includes(q) ||
        (log.resourceType ?? "").toLowerCase().includes(q) ||
        (log.ipAddress ?? "").toLowerCase().includes(q),
    );
  }, [auditRes, search]);

  const totalPages = Math.max(1, Math.ceil(filteredLogs.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedLogs = filteredLogs.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const handleConfirmRevoke = async () => {
    if (!revokeTarget) return;
    try {
      await revokeSession(revokeTarget.id).unwrap();
      pushToast({ title: "সেশন বাতিল করা হয়েছে", variant: "info" });
      setRevokeTarget(null);
    } catch (err) {
      pushToast({
        title: "সেশন বাতিল ব্যর্থ হয়েছে",
        description:
          typeof err === "object" && err !== null && "message" in err
            ? String((err as { message: string }).message)
            : undefined,
        variant: "error",
      });
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb={[{ label: "সিকিউরিটি ও অডিট লগ" }]}
        title="সিকিউরিটি ও অডিট লগ"
        description="সক্রিয় অ্যাডমিন সেশন এবং গুরুত্বপূর্ণ সিস্টেম কার্যক্রমের নিরাপত্তা লগ পর্যবেক্ষণ করুন।"
      />

      {/* Security Summary */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
        <StatCard
          label="সক্রিয় অ্যাডমিন সেশন"
          value={toBengaliDigits(sessions.length)}
          icon={<MonitorSmartphone className="h-4.5 w-4.5" />}
          tone="green"
        />
        <StatCard
          label="অডিট লগ এন্ট্রি"
          value={toBengaliDigits(totalLogs)}
          icon={<Activity className="h-4.5 w-4.5" />}
          tone="neutral"
        />
        <StatCard
          label="নিরাপত্তা নীতি"
          value="CSRF + HttpOnly"
          sublabel="সেশন সুরক্ষিত"
          icon={<ShieldCheck className="h-4.5 w-4.5" />}
          tone="red"
        />
      </div>

      {/* Active Sessions */}
      <section className="rounded-[12px] border border-[#E8ECE8] bg-white p-5">
        <h2 className="mb-4 flex items-center gap-2 border-b border-[#E8ECE8] pb-3 text-[15px] font-semibold text-[#202923]">
          <ShieldCheck className="h-4.5 w-4.5 text-[#028D47]" />
          <span>সক্রিয় সেশনসমূহ</span>
        </h2>

        {sessionsLoading ? (
          <LoadingSkeleton rows={3} />
        ) : sessionsError ? (
          <ErrorState
            description="সক্রিয় সেশন লোড করা যায়নি।"
            onRetry={() => void refetchSessions()}
          />
        ) : sessions.length === 0 ? (
          <EmptyState title="কোনো সক্রিয় সেশন নেই" description="বর্তমানে কোনো সেশন পাওয়া যায়নি।" />
        ) : (
          <div className="space-y-2.5">
            {sessions.map((s) => (
              <div
                key={s.id}
                className="flex flex-col justify-between gap-3 rounded-[10px] border border-[#E8ECE8] bg-[#F8F9F7] p-3.5 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate text-[13px] font-semibold text-[#202923]">
                      {s.userAgent || "Unknown Device"}
                    </p>
                    {s.isCurrent ? <StatusBadge label="Current Session" variant="success" /> : null}
                  </div>
                  <p className="mt-1 text-[12px] text-[#69736D]">
                    IP: {s.ipAddress || "Unknown"} • তৈরি: {formatBengaliDate(s.createdAt)}
                  </p>
                </div>

                {!s.isCurrent ? (
                  <DangerButton
                    type="button"
                    onClick={() => setRevokeTarget(s)}
                    className="min-h-[36px] shrink-0 px-3 py-1.5 text-[12px]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>বাতিল (Revoke)</span>
                  </DangerButton>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Audit Logs */}
      <section className="space-y-3.5">
        <TableToolbar
          search={
            <SearchInput
              value={search}
              onChange={(v) => {
                setSearch(v);
                setPage(1);
              }}
              placeholder="Action, Module বা IP খুঁজুন..."
            />
          }
          actions={
            <span className="text-[12px] font-medium text-[#69736D]">সাম্প্রতিক অডিট লগসমূহ</span>
          }
        />

        {logsLoading ? (
          <LoadingSkeleton rows={5} />
        ) : logsError ? (
          <ErrorState
            description="অডিট লগ লোড করা যায়নি।"
            onRetry={() => void refetchLogs()}
          />
        ) : paginatedLogs.length === 0 ? (
          <EmptyState title="কোনো অডিট লগ নেই" description="এখনো কোনো অডিট লগ রেকর্ড হয়নি।" />
        ) : (
          <>
            <div className="space-y-2.5 md:hidden">
              {paginatedLogs.map((log) => (
                <div
                  key={log.id}
                  className="rounded-[12px] border border-[#E8ECE8] bg-white p-3.5 text-[12px]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-mono font-semibold text-[#202923]">
                      {log.action}
                    </span>
                    <StatusBadge
                      label={log.status}
                      variant={log.status === "SUCCESS" ? "success" : "danger"}
                    />
                  </div>
                  <p className="mt-1 text-[#69736D]">
                    {log.resourceType || "—"} • IP: {log.ipAddress || "—"}
                  </p>
                  <p className="mt-0.5 text-[#929A94]">{formatBengaliDate(log.createdAt)}</p>
                </div>
              ))}
            </div>

            <div className="hidden md:block">
              <DataTable minWidth="min-w-[680px]">
                <thead>
                  <tr className="border-b border-[#E8ECE8] bg-[#F7F8F6] text-[12px] font-semibold text-[#69736D]">
                    <th className="px-4 py-3">অ্যাকশন</th>
                    <th className="px-4 py-3">মডিউল / রিসোর্স</th>
                    <th className="px-4 py-3">ফলাফল</th>
                    <th className="px-4 py-3">IP ঠিকানা</th>
                    <th className="px-4 py-3">সময়</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8ECE8]">
                  {paginatedLogs.map((log) => (
                    <tr key={log.id} className="transition-colors hover:bg-[#F5F7F4]">
                      <td className="px-4 py-3 font-mono text-[12.5px] font-semibold text-[#202923]">
                        {log.action}
                      </td>
                      <td className="px-4 py-3 text-[12.5px] text-[#69736D]">
                        {log.resourceType || "—"}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge
                          label={log.status}
                          variant={log.status === "SUCCESS" ? "success" : "danger"}
                        />
                      </td>
                      <td className="px-4 py-3 font-mono text-[12px] text-[#69736D]">
                        {log.ipAddress || "—"}
                      </td>
                      <td className="px-4 py-3 text-[12px] text-[#69736D]">
                        {formatBengaliDate(log.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </DataTable>
            </div>

            <PaginationBar
              page={safePage}
              totalPages={totalPages}
              totalItems={filteredLogs.length}
              onPageChange={setPage}
            />
          </>
        )}
      </section>

      <ConfirmationDialog
        open={Boolean(revokeTarget)}
        title="সেশন বাতিল করুন"
        description="আপনি কি নিশ্চিতভাবে এই ডিভাইসের সেশনটি বাতিল করতে চান?"
        confirmLabel="বাতিল করুন"
        loading={revoking}
        onConfirm={() => void handleConfirmRevoke()}
        onClose={() => setRevokeTarget(null)}
      />
    </div>
  );
}
