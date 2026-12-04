"use client";

import { useState } from "react";
import { ShieldCheck, Trash2 } from "lucide-react";
import { PageHeader, StatusBadge } from "@/components/dashboard/AdminUi";
import {
  useGetAdminAuditLogsQuery,
  useGetAdminSessionsQuery,
  useRevokeAdminSessionMutation,
} from "@/store/redux/kjfrApi";
import { useAdminStore } from "@/store/use-admin-store";
import { formatBengaliDate } from "@/lib/utils/format";

export default function DashboardSecurityPage() {
  const { data: sessions = [] } = useGetAdminSessionsQuery();
  const { data: auditRes } = useGetAdminAuditLogsQuery({ limit: 50 });
  const auditLogs = auditRes?.items ?? [];
  const [revokeSession] = useRevokeAdminSessionMutation();
  const pushToast = useAdminStore((s) => s.pushToast);
  const [revokingId, setRevokingId] = useState<string | null>(null);

  const handleRevoke = async (id: string) => {
    setRevokingId(id);
    try {
      await revokeSession(id).unwrap();
      pushToast({ title: "সেশন বাতিল করা হয়েছে", variant: "info" });
    } catch (err) {
      pushToast({
        title: "সেশন বাতিল ব্যর্থ হয়েছে",
        description:
          typeof err === "object" && err !== null && "message" in err
            ? String((err as { message: string }).message)
            : undefined,
        variant: "error",
      });
    } finally {
      setRevokingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="সিকিউরিটি ও অডিট লগ"
        description="সক্রিয় অ্যাডমিন সেশন এবং সিস্টেমের নিরাপত্তা অডিট লগ পর্যবেক্ষণ করুন।"
      />

      <section className="rounded-xl border border-[#DCE5DF] bg-white p-5">
        <h2 className="mb-4 flex items-center gap-2 text-base font-extrabold text-[#202923]">
          <ShieldCheck className="h-5 w-5 text-[#078747]" />
          <span>সক্রিয় সেশনসমূহ</span>
        </h2>

        <div className="space-y-3">
          {sessions.length === 0 ? (
            <p className="text-sm text-[#68746C]">কোনো সক্রিয় সেশন পাওয়া যায়নি।</p>
          ) : (
            sessions.map((s) => (
              <div
                key={s.id}
                className="flex flex-col justify-between gap-3 rounded-lg border border-[#DCE5DF] p-3.5 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-xs font-bold text-[#202923]">
                      {s.userAgent || "Unknown Device"}
                    </p>
                    {s.isCurrent ? <StatusBadge label="Current" variant="success" /> : null}
                  </div>
                  <p className="mt-0.5 text-xs text-[#68746C]">
                    IP: {s.ipAddress || "Unknown"} • তৈরি: {formatBengaliDate(s.createdAt)}
                  </p>
                </div>

                {!s.isCurrent ? (
                  <button
                    type="button"
                    disabled={revokingId === s.id}
                    onClick={() => void handleRevoke(s.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100 disabled:opacity-50 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Revoke</span>
                  </button>
                ) : null}
              </div>
            ))
          )}
        </div>
      </section>

      <section className="rounded-xl border border-[#DCE5DF] bg-white p-5">
        <h2 className="mb-4 text-base font-extrabold text-[#202923]">সাম্প্রতিক অডিট লগ</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#DCE5DF] text-[#68746C]">
                <th className="py-2 pr-4 font-bold">Action</th>
                <th className="py-2 pr-4 font-bold">Resource</th>
                <th className="py-2 pr-4 font-bold">Status</th>
                <th className="py-2 pr-4 font-bold">IP</th>
                <th className="py-2 font-bold">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE5DF]/60">
              {auditLogs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-[#68746C]">
                    কোনো অডিট লগ পাওয়া যায়নি।
                  </td>
                </tr>
              ) : (
                auditLogs.map((log) => (
                  <tr key={log.id}>
                    <td className="py-2.5 pr-4 font-mono font-bold text-[#202923]">{log.action}</td>
                    <td className="py-2.5 pr-4 text-[#35453C]">{log.resourceType || "—"}</td>
                    <td className="py-2.5 pr-4">
                      <StatusBadge
                        label={log.status}
                        variant={log.status === "SUCCESS" ? "success" : "danger"}
                      />
                    </td>
                    <td className="py-2.5 pr-4 text-[#68746C]">{log.ipAddress || "—"}</td>
                    <td className="py-2.5 text-[#68746C]">{formatBengaliDate(log.createdAt)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
