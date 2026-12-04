"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Eye, Loader2, Search, XCircle } from "lucide-react";
import { Modal, PageHeader, StatusBadge, inputClass, textareaClass } from "@/components/dashboard/AdminUi";
import type { AdminDonation, DonationStatus } from "@/lib/api/admin";
import { useGetAdminDonationsQuery, useUpdateAdminDonationStatusMutation } from "@/store/redux/kjfrApi";
import { useAdminStore } from "@/store/use-admin-store";
import { formatBdt, formatBengaliDate } from "@/lib/utils/format";

export default function DashboardDonationsPage() {
  const { data: donations = [] } = useGetAdminDonationsQuery();
  const [updateStatus, { isLoading: submitting }] = useUpdateAdminDonationStatusMutation();
  const pushToast = useAdminStore((s) => s.pushToast);

  const [statusFilter, setStatusFilter] = useState<"ALL" | DonationStatus>("ALL");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<AdminDonation | null>(null);
  const [adminNotes, setAdminNotes] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return donations
      .filter((d) => {
        if (statusFilter !== "ALL" && d.status !== statusFilter) return false;
        if (!q) return true;
        return (
          (d.donorName ?? "").toLowerCase().includes(q) ||
          d.donorMobile.toLowerCase().includes(q) ||
          d.transactionId.toLowerCase().includes(q) ||
          d.senderAccountNumber.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [donations, statusFilter, search]);

  const handleStatusChange = async (status: "APPROVED" | "REJECTED") => {
    if (!selected) return;
    try {
      await updateStatus({
        id: selected.id,
        status,
        adminNotes: adminNotes.trim() || undefined,
      }).unwrap();
      pushToast({
        title: status === "APPROVED" ? "অনুদান অনুমোদিত হয়েছে" : "অনুদান বাতিল করা হয়েছে",
        variant: status === "APPROVED" ? "success" : "info",
      });
      setSelected(null);
      setAdminNotes("");
    } catch (err) {
      pushToast({
        title: "অপারেশন ব্যর্থ হয়েছে",
        description:
          typeof err === "object" && err !== null && "message" in err
            ? String((err as { message: string }).message)
            : undefined,
        variant: "error",
      });
    }
  };

  return (
    <div>
      <PageHeader
        title="অনুদান যাচাই ও ব্যবস্থাপনা"
        description="ম্যানুয়াল অনুদানসমূহ যাচাই করে অনুমোদন (APPROVE) বা বাতিল (REJECT) করুন।"
      />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {(["ALL", "PENDING", "APPROVED", "REJECTED"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                statusFilter === tab
                  ? "bg-[#078747] text-white"
                  : "border border-[#DCE5DF] bg-white text-[#35453C]"
              }`}
            >
              {tab === "ALL" ? "সবগুলো" : tab}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute top-2.5 left-3 h-4 w-4 text-[#8B9790]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="নাম, মোবাইল বা TrxID খুঁজুন..."
            className={`${inputClass} pl-9`}
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[#DCE5DF] bg-white">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#DCE5DF] bg-[#F8FAF8] text-xs text-[#68746C]">
              <th className="px-4 py-3 font-bold">দাতা</th>
              <th className="px-4 py-3 font-bold">তহবিল ও মাধ্যম</th>
              <th className="px-4 py-3 font-bold">পরিমাণ</th>
              <th className="px-4 py-3 font-bold">TrxID</th>
              <th className="px-4 py-3 font-bold">অবস্থা</th>
              <th className="px-4 py-3 font-bold">তারিখ</th>
              <th className="px-4 py-3 text-right font-bold">বিস্তারিত</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DCE5DF]/60">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-sm text-[#68746C]">
                  কোনো অনুদান পাওয়া যায়নি।
                </td>
              </tr>
            ) : (
              filtered.map((d) => (
                <tr key={d.id}>
                  <td className="px-4 py-3">
                    <div className="font-bold text-[#202923]">
                      {d.donorName || "নাম প্রকাশে অনিচ্ছুক"}
                    </div>
                    <div className="text-xs text-[#68746C]">{d.donorMobile}</div>
                  </td>
                  <td className="px-4 py-3 text-xs">
                    <div className="font-semibold text-[#202923]">
                      {d.fundTitle || "সাধারণ তহবিল"}
                    </div>
                    <div className="text-[#68746C]">
                      {d.paymentMethodName || d.paymentMethodType} ({d.senderAccountNumber})
                    </div>
                  </td>
                  <td className="px-4 py-3 font-bold text-[#078747]">
                    {formatBdt(Number(d.amount))}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">{d.transactionId}</td>
                  <td className="px-4 py-3">
                    {d.status === "APPROVED" ? (
                      <StatusBadge label="APPROVED" variant="success" />
                    ) : d.status === "REJECTED" ? (
                      <StatusBadge label="REJECTED" variant="danger" />
                    ) : (
                      <StatusBadge label="PENDING" variant="warning" />
                    )}
                  </td>
                  <td className="px-4 py-3 text-xs text-[#68746C]">
                    {formatBengaliDate(d.createdAt)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        setSelected(d);
                        setAdminNotes(d.adminNotes ?? "");
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#DCE5DF] px-2.5 py-1.5 text-xs font-bold text-[#35453C] hover:border-[#078747] hover:text-[#078747] cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>দেখুন</span>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Modal
        open={Boolean(selected)}
        title="অনুদান বিস্তারিত ও যাচাই"
        onClose={() => setSelected(null)}
      >
        {selected ? (
          <div className="space-y-4 text-sm">
            <div className="grid gap-3 rounded-lg bg-[#F8FAF8] p-4 sm:grid-cols-2">
              <div>
                <p className="text-xs text-[#68746C]">দাতার নাম</p>
                <p className="font-bold">{selected.donorName || "নাম প্রকাশে অনিচ্ছুক"}</p>
              </div>
              <div>
                <p className="text-xs text-[#68746C]">মোবাইল</p>
                <p className="font-bold">{selected.donorMobile}</p>
              </div>
              <div>
                <p className="text-xs text-[#68746C]">পরিমাণ</p>
                <p className="font-bold text-[#078747]">{formatBdt(Number(selected.amount))}</p>
              </div>
              <div>
                <p className="text-xs text-[#68746C]">TrxID</p>
                <p className="font-mono font-bold">{selected.transactionId}</p>
              </div>
              <div>
                <p className="text-xs text-[#68746C]">প্রেরকের নম্বর</p>
                <p className="font-semibold">{selected.senderAccountNumber}</p>
              </div>
              <div>
                <p className="text-xs text-[#68746C]">অবস্থা</p>
                <p className="font-bold">{selected.status}</p>
              </div>
            </div>

            {selected.donorNotes ? (
              <div>
                <p className="text-xs font-bold text-[#68746C]">দাতার নোট</p>
                <p className="mt-1 rounded-lg border border-[#DCE5DF] p-3 text-xs">
                  {selected.donorNotes}
                </p>
              </div>
            ) : null}

            {selected.paymentScreenshotUrl ? (
              <div>
                <p className="mb-1 text-xs font-bold text-[#68746C]">পেমেন্ট স্ক্রিনশট</p>
                <a
                  href={selected.paymentScreenshotUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-bold text-[#078747] underline"
                >
                  স্ক্রিনশট দেখুন ↗
                </a>
              </div>
            ) : null}

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#35453C]">
                অ্যাডমিন নোট / বাতিলের কারণ
              </label>
              <textarea
                rows={3}
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                placeholder="ঐচ্ছিক নোট লিখুন..."
                className={textareaClass}
              />
            </div>

            <div className="flex flex-wrap justify-end gap-2 pt-2">
              <button
                type="button"
                disabled={submitting}
                onClick={() => void handleStatusChange("REJECTED")}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 disabled:opacity-50 cursor-pointer"
              >
                {submitting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <XCircle className="h-3.5 w-3.5" />}
                <span>বাতিল (REJECT)</span>
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={() => void handleStatusChange("APPROVED")}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#078747] px-4 py-2 text-xs font-bold text-white hover:bg-[#066e3a] disabled:opacity-50 cursor-pointer"
              >
                {submitting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CheckCircle2 className="h-3.5 w-3.5" />}
                <span>অনুমোদন (APPROVE)</span>
              </button>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
