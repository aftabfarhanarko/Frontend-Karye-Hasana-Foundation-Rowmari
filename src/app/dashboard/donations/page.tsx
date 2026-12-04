"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Clock, Eye, Loader2, Wallet, XCircle } from "lucide-react";
import {
  ActionMenu,
  ConfirmationDialog,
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
  DangerButton,
  TableToolbar,
} from "@/components/dashboard/AdminUi";
import type { AdminDonation, DonationStatus } from "@/lib/api/admin";
import {
  useGetAdminDonationsQuery,
  useUpdateAdminDonationStatusMutation,
} from "@/store/redux/kjfrApi";
import { useAdminStore } from "@/store/use-admin-store";
import { formatBdt, formatBengaliDate, toBengaliDigits } from "@/lib/utils/format";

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
  const [confirmRejectOpen, setConfirmRejectOpen] = useState(false);

  const pendingCount = donations.filter((d) => d.status === "PENDING").length;
  const approvedCount = donations.filter((d) => d.status === "APPROVED").length;
  const rejectedCount = donations.filter((d) => d.status === "REJECTED").length;
  const approvedSum = donations
    .filter((d) => d.status === "APPROVED")
    .reduce((sum, d) => sum + Number(d.amount), 0);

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

  const openDetails = (d: AdminDonation) => {
    setSelected(d);
    setAdminNotes(d.adminNotes ?? "");
    setConfirmRejectOpen(false);
  };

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
        breadcrumb={[{ label: "অনুদান যাচাই ও ব্যবস্থাপনা" }]}
        title="অনুদান যাচাই ও ব্যবস্থাপনা"
        description="ম্যানুয়াল অনুদানসমূহ যাচাই করে অনুমোদন (APPROVE) অথবা বাতিল (REJECT) করুন।"
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        <StatCard
          label="মোট জমা"
          value={toBengaliDigits(donations.length)}
          sublabel={formatBdt(approvedSum)}
          icon={<Wallet className="h-4.5 w-4.5" />}
          tone="neutral"
        />
        <StatCard
          label="অপেক্ষমাণ (Pending)"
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

      {/* Unified Search & Filter Toolbar */}
      <TableToolbar
        search={
          <SearchInput
            value={search}
            onChange={(v) => {
              setSearch(v);
              setPage(1);
            }}
            placeholder="নাম, মোবাইল বা TrxID খুঁজুন..."
          />
        }
        filters={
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
        }
      />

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
          {/* Mobile Compact Record Cards */}
          <div className="space-y-3 md:hidden">
            {paginated.map((d) => (
              <div
                key={d.id}
                className="rounded-[12px] border border-[#E8ECE8] bg-white p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-semibold text-[#202923]">
                      {d.donorName || "নাম প্রকাশে অনিচ্ছুক"}
                    </p>
                    <p className="text-[12px] text-[#69736D]">{d.donorMobile}</p>
                  </div>
                  <StatusBadge
                    label={
                      d.status === "APPROVED"
                        ? "Approved"
                        : d.status === "REJECTED"
                          ? "Rejected"
                          : "Pending"
                    }
                    variant={
                      d.status === "APPROVED"
                        ? "success"
                        : d.status === "REJECTED"
                          ? "danger"
                          : "warning"
                    }
                  />
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2 rounded-[10px] border border-[#E8ECE8] bg-[#F8F9F7] p-2.5 text-[12px]">
                  <div>
                    <p className="text-[#69736D]">পরিমাণ</p>
                    <p className="font-semibold tabular-nums text-[#028D47]">
                      {formatBdt(Number(d.amount))}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#69736D]">TrxID</p>
                    <p className="truncate font-mono font-semibold text-[#202923]">
                      {d.transactionId}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[12px] text-[#69736D]">
                    {formatBengaliDate(d.createdAt)}
                  </span>
                  <SecondaryButton
                    type="button"
                    onClick={() => openDetails(d)}
                    className="min-h-[36px] px-3 py-1.5 text-[12px]"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>বিস্তারিত</span>
                  </SecondaryButton>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Clean White Table */}
          <div className="hidden md:block">
            <DataTable minWidth="min-w-[760px]">
              <thead>
                <tr className="border-b border-[#E8ECE8] bg-[#F7F8F6] text-[12px] font-semibold text-[#69736D]">
                  <th className="px-4 py-3">দাতা</th>
                  <th className="px-4 py-3">পেমেন্ট মাধ্যম ও তহবিল</th>
                  <th className="px-4 py-3">TrxID</th>
                  <th className="px-4 py-3 text-right">পরিমাণ</th>
                  <th className="px-4 py-3">তারিখ</th>
                  <th className="px-4 py-3">অবস্থা</th>
                  <th className="px-4 py-3 text-right">অ্যাকশন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8ECE8]">
                {paginated.map((d) => (
                  <tr key={d.id} className="transition-colors hover:bg-[#F5F7F4]">
                    <td className="px-4 py-3">
                      <p className="font-semibold text-[#202923]">
                        {d.donorName || "নাম প্রকাশে অনিচ্ছুক"}
                      </p>
                      <p className="text-[12px] text-[#69736D]">{d.donorMobile}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-[#202923]">{d.fundTitle || "সাধারণ তহবিল"}</p>
                      <p className="text-[12px] text-[#69736D]">
                        {d.paymentMethodName || d.paymentMethodType} ({d.senderAccountNumber})
                      </p>
                    </td>
                    <td className="px-4 py-3 font-mono text-[12px] text-[#202923]">
                      {d.transactionId}
                    </td>
                    <td className="px-4 py-3 text-right font-semibold tabular-nums text-[#028D47]">
                      {formatBdt(Number(d.amount))}
                    </td>
                    <td className="px-4 py-3 text-[12px] text-[#69736D]">
                      {formatBengaliDate(d.createdAt)}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge
                        label={
                          d.status === "APPROVED"
                            ? "Approved"
                            : d.status === "REJECTED"
                              ? "Rejected"
                              : "Pending"
                        }
                        variant={
                          d.status === "APPROVED"
                            ? "success"
                            : d.status === "REJECTED"
                              ? "danger"
                              : "warning"
                        }
                      />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <ActionMenu
                        items={[
                          {
                            label: "বিস্তারিত দেখুন ও যাচাই",
                            icon: <Eye className="h-3.5 w-3.5" />,
                            onClick: () => openDetails(d),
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

      {/* Details Slide-Over Drawer */}
      <DetailsDrawer
        open={Boolean(selected)}
        title="অনুদান বিস্তারিত ও যাচাই"
        subtitle={selected ? `TrxID: ${selected.transactionId}` : undefined}
        onClose={() => setSelected(null)}
      >
        {selected ? (
          <div className="space-y-5 text-[13px]">
            <div className="grid gap-3 rounded-[12px] border border-[#E8ECE8] bg-[#F8F9F7] p-4 sm:grid-cols-2">
              <div>
                <p className="text-[11.5px] text-[#69736D]">দাতার নাম</p>
                <p className="mt-0.5 font-semibold text-[#202923]">
                  {selected.donorName || "নাম প্রকাশে অনিচ্ছুক"}
                </p>
              </div>
              <div>
                <p className="text-[11.5px] text-[#69736D]">মোবাইল নম্বর</p>
                <p className="mt-0.5 font-semibold text-[#202923]">{selected.donorMobile}</p>
              </div>
              <div>
                <p className="text-[11.5px] text-[#69736D]">পরিমাণ</p>
                <p className="mt-0.5 font-semibold tabular-nums text-[#028D47]">
                  {formatBdt(Number(selected.amount))}
                </p>
              </div>
              <div>
                <p className="text-[11.5px] text-[#69736D]">TrxID</p>
                <p className="mt-0.5 font-mono font-semibold text-[#202923]">
                  {selected.transactionId}
                </p>
              </div>
              <div>
                <p className="text-[11.5px] text-[#69736D]">পেমেন্ট মাধ্যম ও নম্বর</p>
                <p className="mt-0.5 font-medium text-[#202923]">
                  {selected.paymentMethodName || selected.paymentMethodType} —{" "}
                  {selected.senderAccountNumber}
                </p>
              </div>
              <div>
                <p className="text-[11.5px] text-[#69736D]">জমার তারিখ ও অবস্থা</p>
                <div className="mt-1 flex items-center gap-2">
                  <StatusBadge
                    label={selected.status}
                    variant={
                      selected.status === "APPROVED"
                        ? "success"
                        : selected.status === "REJECTED"
                          ? "danger"
                          : "warning"
                    }
                  />
                  <span className="text-[11.5px] text-[#69736D]">
                    {formatBengaliDate(selected.createdAt)}
                  </span>
                </div>
              </div>
            </div>

            {selected.donorNotes ? (
              <div className="rounded-[12px] border border-[#E8ECE8] bg-white p-4">
                <p className="mb-1 text-[11.5px] font-semibold text-[#69736D]">দাতার মন্তব্য</p>
                <p className="text-[13px] leading-relaxed text-[#202923]">{selected.donorNotes}</p>
              </div>
            ) : null}

            {selected.paymentScreenshotUrl ? (
              <div className="rounded-[12px] border border-[#E8ECE8] bg-white p-4">
                <p className="mb-2 text-[11.5px] font-semibold text-[#69736D]">পেমেন্ট প্রমাণপত্র</p>
                <a
                  href={selected.paymentScreenshotUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#780107] underline"
                >
                  সংযুক্ত স্ক্রিনশট দেখুন ↗
                </a>
              </div>
            ) : null}

            <FormTextarea
              label="অ্যাডমিন নোট / বাতিলের কারণ"
              rows={3}
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              placeholder="যাচাই সংক্রান্ত নোট লিখুন..."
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
                onClick={() => void handleStatusChange("APPROVED")}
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
        title="অনুদান বাতিল নিশ্চিত করুন"
        description={`আপনি কি নিশ্চিতভাবে TrxID "${selected?.transactionId ?? ""}" অনুদানটি বাতিল (REJECT) করতে চান?`}
        confirmLabel="বাতিল করুন"
        loading={submitting}
        onConfirm={() => void handleStatusChange("REJECTED")}
        onClose={() => setConfirmRejectOpen(false)}
      />
    </div>
  );
}
