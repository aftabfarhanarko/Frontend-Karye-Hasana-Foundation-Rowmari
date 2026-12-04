"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Eye, Loader2, XCircle } from "lucide-react";
import {
  EmptyState,
  ErrorState,
  FilterDropdown,
  FormTextarea,
  LoadingSkeleton,
  Modal,
  PageHeader,
  PaginationBar,
  PrimaryButton,
  SearchInput,
  SecondaryButton,
  StatusBadge,
} from "@/components/dashboard/AdminUi";
import type { AdminDonation, DonationStatus } from "@/lib/api/admin";
import {
  useGetAdminDonationsQuery,
  useUpdateAdminDonationStatusMutation,
} from "@/store/redux/kjfrApi";
import { useAdminStore } from "@/store/use-admin-store";
import { formatBdt, formatBengaliDate } from "@/lib/utils/format";

const PAGE_SIZE = 10;

export default function DashboardDonationsPage() {
  const { data: donations = [], isLoading, isError, refetch } = useGetAdminDonationsQuery();
  const [updateStatus, { isLoading: submitting }] = useUpdateAdminDonationStatusMutation();
  const pushToast = useAdminStore((s) => s.pushToast);

  const [statusFilter, setStatusFilter] = useState<"ALL" | DonationStatus>("ALL");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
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

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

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
    <div className="space-y-5">
      <PageHeader
        title="অনুদান যাচাই ও ব্যবস্থাপনা"
        description="ম্যানুয়াল অনুদানসমূহ যাচাই করে অনুমোদন (APPROVE) বা বাতিল (REJECT) করুন।"
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          value={search}
          onChange={(v) => {
            setSearch(v);
            setPage(1);
          }}
          placeholder="নাম, মোবাইল বা TrxID খুঁজুন..."
        />
        <FilterDropdown
          label="অনুদান স্ট্যাটাস"
          value={statusFilter}
          onChange={(v) => {
            setStatusFilter(v as "ALL" | DonationStatus);
            setPage(1);
          }}
          options={[
            { value: "ALL", label: "সব স্ট্যাটাস" },
            { value: "PENDING", label: "Pending" },
            { value: "APPROVED", label: "Approved" },
            { value: "REJECTED", label: "Rejected" },
          ]}
        />
      </div>

      {isLoading ? (
        <LoadingSkeleton rows={5} />
      ) : isError ? (
        <ErrorState
          description="অনুদান তালিকা লোড করা যায়নি।"
          onRetry={() => void refetch()}
        />
      ) : paginated.length === 0 ? (
        <EmptyState
          title="কোনো অনুদান পাওয়া যায়নি"
          description="অনুসন্ধান বা ফিল্টার পরিবর্তন করে দেখুন।"
        />
      ) : (
        <>
          {/* Mobile Card View */}
          <div className="space-y-3 md:hidden">
            {paginated.map((d) => (
              <div
                key={d.id}
                className="rounded-2xl border border-[#E8EAE5] bg-white p-4 shadow-[0_1px_2px_rgba(23,32,42,0.04)]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#334155]">
                      {d.donorName || "নাম প্রকাশে অনিচ্ছুক"}
                    </p>
                    <p className="text-xs text-[#64748B]">{d.donorMobile}</p>
                  </div>
                  {d.status === "APPROVED" ? (
                    <StatusBadge label="Approved" variant="success" />
                  ) : d.status === "REJECTED" ? (
                    <StatusBadge label="Rejected" variant="danger" />
                  ) : (
                    <StatusBadge label="Pending" variant="warning" />
                  )}
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-[#FAFAF7] p-3 text-xs">
                  <div>
                    <p className="text-[#64748B]">পরিমাণ</p>
                    <p className="font-bold text-[#009B55]">{formatBdt(Number(d.amount))}</p>
                  </div>
                  <div>
                    <p className="text-[#64748B]">TrxID</p>
                    <p className="truncate font-mono font-semibold text-[#334155]">
                      {d.transactionId}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs text-[#64748B]">
                    {formatBengaliDate(d.createdAt)}
                  </span>
                  <SecondaryButton
                    type="button"
                    onClick={() => {
                      setSelected(d);
                      setAdminNotes(d.adminNotes ?? "");
                    }}
                    className="min-h-[40px] px-3 py-1.5 text-xs"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>বিস্তারিত</span>
                  </SecondaryButton>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table View */}
          <div className="hidden overflow-x-auto rounded-2xl border border-[#E8EAE5] bg-white shadow-[0_1px_2px_rgba(23,32,42,0.04)] md:block">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#E8EAE5] bg-[#FAFAF7] text-xs text-[#64748B]">
                  <th className="px-4 py-3.5 font-semibold">দাতা</th>
                  <th className="px-4 py-3.5 font-semibold">তহবিল ও মাধ্যম</th>
                  <th className="px-4 py-3.5 font-semibold">পরিমাণ</th>
                  <th className="px-4 py-3.5 font-semibold">TrxID</th>
                  <th className="px-4 py-3.5 font-semibold">অবস্থা</th>
                  <th className="px-4 py-3.5 font-semibold">তারিখ</th>
                  <th className="px-4 py-3.5 text-right font-semibold">অ্যাকশন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8EAE5]/70">
                {paginated.map((d) => (
                  <tr key={d.id} className="hover:bg-[#FAFAF7]/60">
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-[#334155]">
                        {d.donorName || "নাম প্রকাশে অনিচ্ছুক"}
                      </p>
                      <p className="text-xs text-[#64748B]">{d.donorMobile}</p>
                    </td>
                    <td className="px-4 py-3.5 text-xs">
                      <p className="font-semibold text-[#334155]">
                        {d.fundTitle || "সাধারণ তহবিল"}
                      </p>
                      <p className="text-[#64748B]">
                        {d.paymentMethodName || d.paymentMethodType} ({d.senderAccountNumber})
                      </p>
                    </td>
                    <td className="px-4 py-3.5 font-bold text-[#009B55]">
                      {formatBdt(Number(d.amount))}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-[#334155]">
                      {d.transactionId}
                    </td>
                    <td className="px-4 py-3.5">
                      {d.status === "APPROVED" ? (
                        <StatusBadge label="Approved" variant="success" />
                      ) : d.status === "REJECTED" ? (
                        <StatusBadge label="Rejected" variant="danger" />
                      ) : (
                        <StatusBadge label="Pending" variant="warning" />
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#64748B]">
                      {formatBengaliDate(d.createdAt)}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <SecondaryButton
                        type="button"
                        onClick={() => {
                          setSelected(d);
                          setAdminNotes(d.adminNotes ?? "");
                        }}
                        className="min-h-[38px] px-3 py-1.5 text-xs"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>দেখুন</span>
                      </SecondaryButton>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <PaginationBar page={safePage} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}

      <Modal
        open={Boolean(selected)}
        title="অনুদান বিস্তারিত ও যাচাই"
        onClose={() => setSelected(null)}
      >
        {selected ? (
          <div className="space-y-4 text-sm">
            <div className="grid gap-3 rounded-xl border border-[#E8EAE5] bg-[#FAFAF7] p-4 sm:grid-cols-2">
              <div>
                <p className="text-xs text-[#64748B]">দাতার নাম</p>
                <p className="font-bold text-[#334155]">
                  {selected.donorName || "নাম প্রকাশে অনিচ্ছুক"}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#64748B]">মোবাইল</p>
                <p className="font-bold text-[#334155]">{selected.donorMobile}</p>
              </div>
              <div>
                <p className="text-xs text-[#64748B]">পরিমাণ</p>
                <p className="font-bold text-[#009B55]">{formatBdt(Number(selected.amount))}</p>
              </div>
              <div>
                <p className="text-xs text-[#64748B]">TrxID</p>
                <p className="font-mono font-bold text-[#334155]">{selected.transactionId}</p>
              </div>
              <div>
                <p className="text-xs text-[#64748B]">প্রেরকের নম্বর</p>
                <p className="font-semibold text-[#334155]">{selected.senderAccountNumber}</p>
              </div>
              <div>
                <p className="text-xs text-[#64748B]">বর্তমান অবস্থা</p>
                <p className="font-bold text-[#334155]">{selected.status}</p>
              </div>
            </div>

            {selected.donorNotes ? (
              <div>
                <p className="mb-1 text-xs font-semibold text-[#64748B]">দাতার নোট</p>
                <p className="rounded-xl border border-[#E8EAE5] p-3 text-xs text-[#334155]">
                  {selected.donorNotes}
                </p>
              </div>
            ) : null}

            {selected.paymentScreenshotUrl ? (
              <div>
                <p className="mb-1 text-xs font-semibold text-[#64748B]">পেমেন্ট স্ক্রিনশট</p>
                <a
                  href={selected.paymentScreenshotUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-semibold text-[#A50016] underline"
                >
                  স্ক্রিনশট দেখুন ↗
                </a>
              </div>
            ) : null}

            <FormTextarea
              label="অ্যাডমিন নোট / বাতিলের কারণ"
              rows={3}
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              placeholder="ঐচ্ছিক নোট লিখুন..."
            />

            <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
              <PrimaryButton
                type="button"
                disabled={submitting}
                onClick={() => void handleStatusChange("REJECTED")}
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <XCircle className="h-4 w-4" />
                )}
                <span>বাতিল (REJECT)</span>
              </PrimaryButton>
              <button
                type="button"
                disabled={submitting}
                onClick={() => void handleStatusChange("APPROVED")}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#009B55] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#008046] disabled:opacity-60 cursor-pointer"
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <CheckCircle2 className="h-4 w-4" />
                )}
                <span>অনুমোদন (APPROVE)</span>
              </button>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
