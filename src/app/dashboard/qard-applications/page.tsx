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
import type { AdminQardApplication } from "@/lib/api/foundation-types";
import {
  useGetAdminQardApplicationsQuery,
  useUpdateAdminQardStatusMutation,
} from "@/store/redux/kjfrApi";
import { useAdminStore } from "@/store/use-admin-store";
import { formatBdt, formatBengaliDate } from "@/lib/utils/format";

const PAGE_SIZE = 10;

export default function DashboardQardApplicationsPage() {
  const { data: items = [], isLoading, isError, refetch } = useGetAdminQardApplicationsQuery();
  const [updateStatus, { isLoading: submitting }] = useUpdateAdminQardStatusMutation();
  const pushToast = useAdminStore((s) => s.pushToast);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<AdminQardApplication | null>(null);
  const [adminNotes, setAdminNotes] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (statusFilter !== "ALL" && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.applicantName.toLowerCase().includes(q) ||
        item.mobileNumber.toLowerCase().includes(q) ||
        item.referenceCode.toLowerCase().includes(q)
      );
    });
  }, [items, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleStatus = async (status: "APPROVED" | "REJECTED") => {
    if (!selected) return;
    try {
      await updateStatus({
        id: selected.id,
        status,
        adminNotes: adminNotes.trim() || undefined,
      }).unwrap();
      pushToast({
        title: status === "APPROVED" ? "আবেদন অনুমোদিত হয়েছে" : "আবেদন বাতিল করা হয়েছে",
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
        title="কর্জে হাসানা আবেদনসমূহ"
        description="সুদমুক্ত কর্জে হাসানা ঋণের জন্য প্রাপ্ত আবেদনগুলো যাচাই ও অনুমোদন করুন।"
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          value={search}
          onChange={(v) => {
            setSearch(v);
            setPage(1);
          }}
          placeholder="আবেদনকারীর নাম, মোবাইল বা রেফারেন্স..."
        />
        <FilterDropdown
          label="আবেদন স্ট্যাটাস"
          value={statusFilter}
          onChange={(v) => {
            setStatusFilter(v);
            setPage(1);
          }}
          options={[
            { value: "ALL", label: "সব আবেদন" },
            { value: "PENDING", label: "Pending" },
            { value: "APPROVED", label: "Approved" },
            { value: "REJECTED", label: "Rejected" },
          ]}
        />
      </div>

      {isLoading ? (
        <LoadingSkeleton rows={4} />
      ) : isError ? (
        <ErrorState description="আবেদন তালিকা লোড করা যায়নি।" onRetry={() => void refetch()} />
      ) : paginated.length === 0 ? (
        <EmptyState
          title="কোনো আবেদন পাওয়া যায়নি"
          description="নতুন কর্জে হাসানা আবেদন জমা হলে এখানে প্রদর্শিত হবে।"
        />
      ) : (
        <>
          <div className="overflow-x-auto rounded-2xl border border-[#E8EAED] bg-white shadow-[0_1px_2px_rgba(23,32,42,0.04)]">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#E8EAED] bg-[#F7F8FA] text-xs text-[#687385]">
                  <th className="px-4 py-3.5 font-semibold">আবেদনকারী</th>
                  <th className="px-4 py-3.5 font-semibold">উদ্দেশ্য</th>
                  <th className="px-4 py-3.5 font-semibold">চাহিত পরিমাণ</th>
                  <th className="px-4 py-3.5 font-semibold">অবস্থা</th>
                  <th className="px-4 py-3.5 font-semibold">তারিখ</th>
                  <th className="px-4 py-3.5 text-right font-semibold">অ্যাকশন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8EAED]/70">
                {paginated.map((item) => (
                  <tr key={item.id} className="hover:bg-[#F7F8FA]/60">
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-[#17202A]">{item.applicantName}</p>
                      <p className="text-xs text-[#687385]">
                        {item.mobileNumber} • {item.referenceCode}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#687385]">{item.purposeCategory}</td>
                    <td className="px-4 py-3.5 font-bold text-[#176B45]">
                      {formatBdt(Number(item.requestedAmount))}
                    </td>
                    <td className="px-4 py-3.5">
                      {item.status === "APPROVED" ? (
                        <StatusBadge label="Approved" variant="success" />
                      ) : item.status === "REJECTED" ? (
                        <StatusBadge label="Rejected" variant="danger" />
                      ) : (
                        <StatusBadge label="Pending" variant="warning" />
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#687385]">
                      {formatBengaliDate(item.createdAt)}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <SecondaryButton
                        type="button"
                        onClick={() => {
                          setSelected(item);
                          setAdminNotes(item.adminNotes ?? "");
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
        title="কর্জে হাসানা আবেদন পর্যালোচনা"
        onClose={() => setSelected(null)}
      >
        {selected ? (
          <div className="space-y-4 text-sm">
            <div className="grid gap-3 rounded-xl border border-[#E8EAED] bg-[#F7F8FA] p-4 sm:grid-cols-2">
              <div>
                <p className="text-xs text-[#687385]">আবেদনকারী</p>
                <p className="font-bold text-[#17202A]">{selected.applicantName}</p>
              </div>
              <div>
                <p className="text-xs text-[#687385]">মোবাইল</p>
                <p className="font-bold text-[#17202A]">{selected.mobileNumber}</p>
              </div>
              <div>
                <p className="text-xs text-[#687385]">চাহিত পরিমাণ</p>
                <p className="font-bold text-[#176B45]">
                  {formatBdt(Number(selected.requestedAmount))}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#687385]">উদ্দেশ্য</p>
                <p className="font-semibold text-[#17202A]">{selected.purposeCategory}</p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-xs text-[#687385]">ঠিকানা</p>
                <p className="font-medium text-[#17202A]">{selected.address}</p>
              </div>
            </div>

            <FormTextarea
              label="অ্যাডমিন নোট"
              rows={3}
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
            />

            <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
              <PrimaryButton
                type="button"
                disabled={submitting}
                onClick={() => void handleStatus("REJECTED")}
              >
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <XCircle className="h-4 w-4" />}
                <span>বাতিল (REJECT)</span>
              </PrimaryButton>
              <button
                type="button"
                disabled={submitting}
                onClick={() => void handleStatus("APPROVED")}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#176B45] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#125536] disabled:opacity-60 cursor-pointer"
              >
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
                <span>অনুমোদন (APPROVE)</span>
              </button>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
