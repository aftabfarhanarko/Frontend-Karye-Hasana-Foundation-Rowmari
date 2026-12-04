"use client";

import { useMemo, useState } from "react";
import { ShieldCheck, Trash2 } from "lucide-react";
import {
  ConfirmationDialog,
  EmptyState,
  ErrorState,
  LoadingSkeleton,
  PageHeader,
  PaginationBar,
  SearchInput,
  StatusBadge,
} from "@/components/dashboard/AdminUi";
import type { AdminSession } from "@/lib/api/admin";
import {
  useGetAdminAuditLogsQuery,
  useGetAdminSessionsQuery,
  useRevokeAdminSessionMutation,
} from "@/store/redux/kjfrApi";
import { useAdminStore } from "@/store/use-admin-store";
import { formatBengaliDate } from "@/lib/utils/format";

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
        title="সিকিউরিটি ও অডিট লগ"
        description="সক্রিয় অ্যাডমিন সেশন এবং সিস্টেমের নিরাপত্তা অডিট লগ পর্যবেক্ষণ করুন।"
      />

      <section className="rounded-2xl border border-[#E8EAE5] bg-white p-5 shadow-[0_1px_2px_rgba(23,32,42,0.04)]">
        <h2 className="mb-4 flex items-center gap-2 text-base font-bold text-[#334155]">
          <ShieldCheck className="h-5 w-5 text-[#009B55]" />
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
          <div className="space-y-3">
            {sessions.map((s) => (
              <div
                key={s.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-[#E8EAE5] bg-[#FAFAF7] p-3.5 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate text-xs font-bold text-[#334155]">
                      {s.userAgent || "Unknown Device"}
                    </p>
                    {s.isCurrent ? <StatusBadge label="Current" variant="success" /> : null}
                  </div>
                  <p className="mt-1 text-xs text-[#64748B]">
                    IP: {s.ipAddress || "Unknown"} • তৈরি: {formatBengaliDate(s.createdAt)}
                  </p>
                </div>

                {!s.isCurrent ? (
                  <button
                    type="button"
                    onClick={() => setRevokeTarget(s)}
                    className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#A50016]/25 bg-white px-3 py-1.5 text-xs font-semibold text-[#A50016] hover:bg-[#A50016]/5 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Revoke</span>
                  </button>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-[#E8EAE5] bg-white p-5 shadow-[0_1px_2px_rgba(23,32,42,0.04)]">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-base font-bold text-[#334155]">সাম্প্রতিক অডিট লগ</h2>
          <SearchInput
            value={search}
            onChange={(v) => {
              setSearch(v);
              setPage(1);
            }}
            placeholder="Action, Resource বা IP খুঁজুন..."
          />
        </div>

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
                  className="rounded-xl border border-[#E8EAE5] bg-[#FAFAF7] p-3 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-mono font-bold text-[#334155]">
                      {log.action}
                    </span>
                    <StatusBadge
                      label={log.status}
                      variant={log.status === "SUCCESS" ? "success" : "danger"}
                    />
                  </div>
                  <p className="mt-1 text-[#64748B]">
                    {log.resourceType || "—"} • IP: {log.ipAddress || "—"}
                  </p>
                  <p className="mt-0.5 text-[#64748B]">{formatBengaliDate(log.createdAt)}</p>
                </div>
              ))}
            </div>

            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E8EAE5] text-[#64748B]">
                    <th className="py-2.5 pr-4 font-semibold">Action</th>
                    <th className="py-2.5 pr-4 font-semibold">Resource</th>
                    <th className="py-2.5 pr-4 font-semibold">Status</th>
                    <th className="py-2.5 pr-4 font-semibold">IP</th>
                    <th className="py-2.5 font-semibold">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8EAE5]/70">
                  {paginatedLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-[#FAFAF7]/60">
                      <td className="py-3 pr-4 font-mono font-semibold text-[#334155]">
                        {log.action}
                      </td>
                      <td className="py-3 pr-4 text-[#64748B]">{log.resourceType || "—"}</td>
                      <td className="py-3 pr-4">
                        <StatusBadge
                          label={log.status}
                          variant={log.status === "SUCCESS" ? "success" : "danger"}
                        />
                      </td>
                      <td className="py-3 pr-4 text-[#64748B]">{log.ipAddress || "—"}</td>
                      <td className="py-3 text-[#64748B]">{formatBengaliDate(log.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <PaginationBar page={safePage} totalPages={totalPages} onPageChange={setPage} />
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
