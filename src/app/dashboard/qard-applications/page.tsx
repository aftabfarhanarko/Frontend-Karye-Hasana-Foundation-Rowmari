"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Clock, Eye, FileSpreadsheet, Loader2, XCircle } from "lucide-react";
import {
  ActionMenu,
  ConfirmationDialog,
  DangerButton,
  DataTable,
  DetailsDrawer,
  EmptyState,
  ErrorState,
  FilterDropdown,
  FormTextarea,
  LoadingSkeleton,
  PageHeader,
  PaginationBar,
  SearchInput,
  SecondaryButton,
  StatCard,
  StatusBadge,
  SuccessButton,
  TableToolbar,
} from "@/components/dashboard/AdminUi";
import type { AdminQardApplication } from "@/lib/api/foundation-types";
import {
  useGetAdminQardApplicationsQuery,
  useUpdateAdminQardStatusMutation,
} from "@/store/redux/kjfrApi";
import { useAdminStore } from "@/store/use-admin-store";
import { formatBdt, formatBengaliDate, toBengaliDigits } from "@/lib/utils/format";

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
  const [confirmRejectOpen, setConfirmRejectOpen] = useState(false);

  const pendingCount = items.filter((i) => i.status === "PENDING").length;
  const approvedCount = items.filter((i) => i.status === "APPROVED").length;
  const rejectedCount = items.filter((i) => i.status === "REJECTED").length;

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

  const openReview = (item: AdminQardApplication) => {
    setSelected(item);
    setAdminNotes(item.adminNotes ?? "");
    setConfirmRejectOpen(false);
  };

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
      setConfirmRejectOpen(false);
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
        breadcrumb={[{ label: "কর্জে হাসানা আবেদনসমূহ" }]}
        title="কর্জে হাসানা আবেদনসমূহ"
        description="সুদমুক্ত কর্জে হাসানা ঋণ সহায়তার জন্য প্রাপ্ত আবেদনগুলো যাচাই ও অনুমোদন করুন।"
      />

      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        <StatCard
          label="মোট আবেদন"
          value={toBengaliDigits(items.length)}
          icon={<FileSpreadsheet className="h-4.5 w-4.5" />}
          tone="neutral"
        />
        <StatCard
          label="পর্যালোচনাধীন (Pending)"
          value={toBengaliDigits(pendingCount)}
          icon={<Clock className="h-4.5 w-4.5" />}
          tone="amber"
        />
        <StatCard
          label="অনুমোদিত (Approved)"
          value={toBengaliDigits(approvedCount)}
          icon={<CheckCircle2 className="h-4.5 w-4.5" />}
          tone="green"
        />
        <StatCard
          label="বাতিল (Rejected)"
          value={toBengaliDigits(rejectedCount)}
          icon={<XCircle className="h-4.5 w-4.5" />}
          tone="red"
        />
      </div>

      <TableToolbar
        search={
          <SearchInput
            value={search}
            onChange={(v) => {
              setSearch(v);
              setPage(1);
            }}
            placeholder="আবেদনকারীর নাম, মোবাইল বা রেফারেন্স..."
          />
        }
        filters={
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
        }
      />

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
          {/* Mobile Compact Cards */}
          <div className="space-y-3 md:hidden">
            {paginated.map((item) => (
              <div key={item.id} className="rounded-[12px] border border-[#E8ECE8] bg-white p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-semibold text-[#202923]">
                      {item.applicantName}
                    </p>
                    <p className="text-[12px] text-[#69736D]">
                      {item.mobileNumber} • {item.referenceCode}
                    </p>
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
                <div className="mt-3 flex items-center justify-between border-t border-[#E8ECE8] pt-2.5 text-[12px]">
                  <span className="font-semibold tabular-nums text-[#028D47]">
                    {formatBdt(Number(item.requestedAmount))}
                  </span>
                  <SecondaryButton
                    type="button"
                    onClick={() => openReview(item)}
                    className="min-h-[34px] px-3 py-1 text-[12px]"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>পর্যালোচনা</span>
                  </SecondaryButton>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block">
            <DataTable minWidth="min-w-[740px]">
              <thead>
                <tr className="border-b border-[#E8ECE8] bg-[#F7F8F6] text-[12px] font-semibold text-[#69736D]">
                  <th className="px-4 py-3">আবেদন আইডি ও আবেদনকারী</th>
                  <th className="px-4 py-3">ফোন ও উদ্দেশ্য</th>
                  <th className="px-4 py-3 text-right">চাহিত পরিমাণ</th>
                  <th className="px-4 py-3">জমার তারিখ</th>
                  <th className="px-4 py-3">অবস্থা</th>
                  <th className="px-4 py-3 text-right">অ্যাকশন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8ECE8]">
                {paginated.map((item) => (
                  <tr key={item.id} className="transition-colors hover:bg-[#F5F7F4]">
                    <td className="px-4 py-3">
                      <p className="font-semibold text-[#202923]">{item.applicantName}</p>
                      <p className="font-mono text-[11.5px] text-[#69736D]">{item.referenceCode}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-[#202923]">{item.mobileNumber}</p>
                      <p className="text-[12px] text-[#69736D]">{item.purposeCategory}</p>
                    </td>
                    <td className="px-4 py-3 text-right font-semibold tabular-nums text-[#028D47]">
                      {formatBdt(Number(item.requestedAmount))}
                    </td>
                    <td className="px-4 py-3 text-[12px] text-[#69736D]">
                      {formatBengaliDate(item.createdAt)}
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
                    <td className="px-4 py-3 text-right">
                      <ActionMenu
                        items={[
                          {
                            label: "বিস্তারিত দেখুন ও পর্যালোচনা",
                            icon: <Eye className="h-3.5 w-3.5" />,
                            onClick: () => openReview(item),
                          },
                        ]}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </DataTable>
          </div>

          <PaginationBar
            page={safePage}
            totalPages={totalPages}
            totalItems={filtered.length}
            onPageChange={setPage}
          />
        </>
      )}

      {/* Structured Review Details Drawer */}
      <DetailsDrawer
        open={Boolean(selected)}
        title="কর্জে হাসানা আবেদন পর্যালোচনা"
        subtitle={selected ? `রেফারেন্স: ${selected.referenceCode}` : undefined}
        onClose={() => setSelected(null)}
      >
        {selected ? (
          <div className="space-y-5 text-[13px]">
            {/* Status Timeline */}
            <div className="rounded-[12px] border border-[#E8ECE8] bg-[#F8F9F7] p-4">
              <p className="mb-3 text-[11.5px] font-semibold text-[#69736D]">আবেদন অগ্রগতি</p>
              <div className="flex items-center gap-2 text-[12px]">
                <span className="inline-flex items-center gap-1 rounded-md bg-[#028D47]/10 px-2 py-1 font-semibold text-[#027239]">
                  ১. জমা সম্পন্ন
                </span>
                <span className="h-px flex-1 bg-[#D7DDD7]" />
                <span
                  className={
                    selected.status === "PENDING"
                      ? "inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-1 font-semibold text-amber-800"
                      : "inline-flex items-center gap-1 rounded-md bg-[#028D47]/10 px-2 py-1 font-semibold text-[#027239]"
                  }
                >
                  ২. যাচাই ও পর্যালোচনা
                </span>
                <span className="h-px flex-1 bg-[#D7DDD7]" />
                <StatusBadge
                  label={
                    selected.status === "APPROVED"
                      ? "৩. অনুমোদিত"
                      : selected.status === "REJECTED"
                        ? "৩. বাতিল"
                        : "৩. সিদ্ধান্ত অপেক্ষমাণ"
                  }
                  variant={
                    selected.status === "APPROVED"
                      ? "success"
                      : selected.status === "REJECTED"
                        ? "danger"
                        : "warning"
                  }
                />
              </div>
            </div>

            {/* Structured Information */}
            <div className="grid gap-3 rounded-[12px] border border-[#E8ECE8] bg-white p-4 sm:grid-cols-2">
              <div>
                <p className="text-[11.5px] text-[#69736D]">আবেদনকারীর নাম</p>
                <p className="mt-0.5 font-semibold text-[#202923]">{selected.applicantName}</p>
              </div>
              <div>
                <p className="text-[11.5px] text-[#69736D]">যোগাযোগের মোবাইল</p>
                <p className="mt-0.5 font-semibold text-[#202923]">{selected.mobileNumber}</p>
              </div>
              <div>
                <p className="text-[11.5px] text-[#69736D]">চাহিত সহায়তা পরিমাণ</p>
                <p className="mt-0.5 font-semibold tabular-nums text-[#028D47]">
                  {formatBdt(Number(selected.requestedAmount))}
                </p>
              </div>
              <div>
                <p className="text-[11.5px] text-[#69736D]">আবেদনের খাত</p>
                <p className="mt-0.5 font-medium text-[#202923]">{selected.purposeCategory}</p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-[11.5px] text-[#69736D]">ঠিকানা</p>
                <p className="mt-0.5 text-[#202923]">{selected.address}</p>
              </div>
            </div>

            <FormTextarea
              label="অ্যাডমিন নোট ও পর্যালোচনা মন্তব্য"
              rows={3}
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              placeholder="যাচাইকৃত তথ্য বা মন্তব্য লিখুন..."
            />

            <div className="flex flex-col-reverse gap-2 border-t border-[#E8ECE8] pt-4 sm:flex-row sm:justify-end">
              <DangerButton
                type="button"
                disabled={submitting}
                onClick={() => setConfirmRejectOpen(true)}
              >
                <XCircle className="h-4 w-4" />
                <span>বাতিল (REJECT)</span>
              </DangerButton>
              <SuccessButton
                type="button"
                disabled={submitting}
                onClick={() => void handleStatus("APPROVED")}
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <CheckCircle2 className="h-4 w-4" />
                )}
                <span>অনুমোদন (APPROVE)</span>
              </SuccessButton>
            </div>
          </div>
        ) : null}
      </DetailsDrawer>

      <ConfirmationDialog
        open={confirmRejectOpen}
        title="আবেদন বাতিল নিশ্চিত করুন"
        description={`আপনি কি নিশ্চিতভাবে "${selected?.applicantName ?? ""}"-এর আবেদনটি বাতিল করতে চান?`}
        confirmLabel="বাতিল করুন"
        loading={submitting}
        onConfirm={() => void handleStatus("REJECTED")}
        onClose={() => setConfirmRejectOpen(false)}
      />
    </div>
  );
}
