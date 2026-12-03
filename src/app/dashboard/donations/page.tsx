"use client";

import { useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Eye,
  HandCoins,
  ShieldCheck,
  Wallet,
  XCircle,
} from "lucide-react";
import { adminDonationService } from "@/app/dashboard/_services/donation.service";
import { useDashboardDataStore } from "@/app/dashboard/_stores/dashboard-data.store";
import { useDashboardUiStore } from "@/app/dashboard/_stores/dashboard-ui.store";
import type { AdminDonationRecord, DonationStatus } from "@/app/dashboard/_types/donation.types";
import { formatBdt, formatBengaliDate, toBengaliDigits } from "@/lib/utils/format";
import { PageHeader } from "@/app/dashboard/_components/shared/PageHeader";
import { StatisticsCard } from "@/app/dashboard/_components/shared/StatisticsCard";
import { StatusBadge } from "@/app/dashboard/_components/shared/StatusBadge";
import { SearchInput } from "@/app/dashboard/_components/shared/SearchInput";
import { FilterDropdown } from "@/app/dashboard/_components/shared/FilterDropdown";
import { DateRangePicker } from "@/app/dashboard/_components/shared/DateRangePicker";
import { Pagination } from "@/app/dashboard/_components/shared/Pagination";
import { FormDrawer } from "@/app/dashboard/_components/shared/FormDrawer";
import { ConfirmDialog } from "@/app/dashboard/_components/shared/ConfirmDialog";
import { ImagePreview } from "@/app/dashboard/_components/shared/ImageUploader";
import { DataTable, type DataTableColumn } from "@/app/dashboard/_components/tables/DataTable";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

const PAGE_SIZE = 6;

export default function DashboardDonationsPage() {
  const donations = useDashboardDataStore((s) => s.donations);
  const funds = useDashboardDataStore((s) => s.funds);
  const paymentMethods = useDashboardDataStore((s) => s.paymentMethods);
  const updateDonationNotes = useDashboardDataStore((s) => s.updateDonationNotes);
  const pushToast = useDashboardUiStore((s) => s.pushToast);

  const [statusTab, setStatusTab] = useState<"ALL" | DonationStatus>("ALL");
  const [search, setSearch] = useState("");
  const [methodFilter, setMethodFilter] = useState("all");
  const [fundFilter, setFundFilter] = useState("all");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [page, setPage] = useState(1);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [approveTarget, setApproveTarget] = useState<AdminDonationRecord | null>(null);
  const [rejectTarget, setRejectTarget] = useState<AdminDonationRecord | null>(null);
  const [rejectReason, setRejectReason] = useState("");

  const selectedDonation = donations.find((d) => d.id === selectedId) ?? null;

  const approvedList = donations.filter((d) => d.status === "APPROVED");
  const pendingList = donations.filter((d) => d.status === "PENDING");
  const rejectedList = donations.filter((d) => d.status === "REJECTED");
  const verifiedAmount = approvedList.reduce((acc, item) => acc + item.amount, 0);

  const filteredDonations = useMemo(() => {
    const q = search.trim().toLowerCase();
    return donations
      .filter((item) => {
        if (statusTab !== "ALL" && item.status !== statusTab) return false;
        if (methodFilter !== "all" && item.paymentMethodCode !== methodFilter) return false;
        if (fundFilter !== "all" && item.donationFundId !== fundFilter) return false;
        const isoDay = item.submittedAt.slice(0, 10);
        if (fromDate && isoDay < fromDate) return false;
        if (toDate && isoDay > toDate) return false;
        if (!q) return true;
        return (
          item.donorName.toLowerCase().includes(q) ||
          item.mobileNumber.toLowerCase().includes(q) ||
          item.transactionId.toLowerCase().includes(q) ||
          item.referenceCode.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
  }, [donations, statusTab, methodFilter, fundFilter, fromDate, toDate, search]);

  const totalPages = Math.max(1, Math.ceil(filteredDonations.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filteredDonations.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const openDetails = (record: AdminDonationRecord) => {
    setSelectedId(record.id);
    setNoteDraft(record.internalNotes ?? "");
  };

  const handleConfirmApprove = async () => {
    if (!approveTarget) return;
    await adminDonationService.updateStatus({
      id: approveTarget.id,
      status: "APPROVED",
      internalNotes: selectedId === approveTarget.id ? noteDraft : approveTarget.internalNotes ?? undefined,
    });
    pushToast({
      title: "অনুদান অনুমোদিত ও যাচাইকৃত হয়েছে",
      description: `${approveTarget.donorName} — ${formatBdt(approveTarget.amount)} (${approveTarget.referenceCode})`,
      variant: "success",
    });
    setApproveTarget(null);
  };

  const handleConfirmReject = async () => {
    if (!rejectTarget) return;
    await adminDonationService.updateStatus({
      id: rejectTarget.id,
      status: "REJECTED",
      rejectionReason:
        rejectReason.trim() || "অ্যাকাউন্ট স্টেটমেন্টের সাথে TrxID মিলেনি।",
      internalNotes: selectedId === rejectTarget.id ? noteDraft : rejectTarget.internalNotes ?? undefined,
    });
    pushToast({
      title: "অনুদান বাতিল (REJECTED) করা হয়েছে",
      description: `${rejectTarget.referenceCode} মোট যাচাইকৃত অর্থ থেকে বাদ রাখা হয়েছে।`,
      variant: "error",
    });
    setRejectReason("");
    setRejectTarget(null);
  };

  const columns: DataTableColumn<AdminDonationRecord>[] = [
    {
      key: "referenceCode",
      header: "Donation ID",
      render: (row) => (
        <span className="font-mono text-xs font-bold text-[#202923]">
          {row.referenceCode}
        </span>
      ),
    },
    {
      key: "donorName",
      header: "Donor Name",
      render: (row) => (
        <div>
          <p className="font-bold text-[#202923]">{row.donorName}</p>
          {row.status === "APPROVED" ? (
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#078747]">
              <ShieldCheck className="h-3 w-3" aria-hidden="true" />
              Verified
            </span>
          ) : null}
        </div>
      ),
    },
    {
      key: "mobileNumber",
      header: "Phone",
      render: (row) => <span className="font-mono text-xs">{row.mobileNumber}</span>,
    },
    {
      key: "donationFundTitle",
      header: "Donation Fund",
      render: (row) => (
        <span className="line-clamp-1 max-w-[180px] text-xs font-medium text-[#35453C]">
          {row.donationFundTitle}
        </span>
      ),
    },
    {
      key: "amount",
      header: "Amount",
      align: "right",
      render: (row) => (
        <span
          className={cn(
            "font-extrabold tabular-nums",
            row.status === "REJECTED" ? "text-[#68746C] line-through" : "text-[#078747]",
          )}
        >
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
      key: "senderAccount",
      header: "Sender Account",
      render: (row) => <span className="font-mono text-xs">{row.senderAccount}</span>,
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
      header: "Submitted",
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
      render: (row) => (
        <div
          className="flex items-center justify-end gap-1.5"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => openDetails(row)}
            className="inline-flex h-8 items-center gap-1 rounded-md border border-[#DCE5DF] bg-white px-2.5 text-xs font-semibold text-[#202923] hover:border-[#078747] hover:text-[#078747] cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Details</span>
          </button>
          {row.status === "PENDING" ? (
            <>
              <button
                type="button"
                onClick={() => setApproveTarget(row)}
                aria-label="অনুমোদন"
                className="inline-flex h-8 items-center rounded-md bg-[#078747] px-2.5 text-xs font-bold text-white hover:bg-[#056B38] cursor-pointer"
              >
                Approve
              </button>
              <button
                type="button"
                onClick={() => {
                  setRejectReason("");
                  setRejectTarget(row);
                }}
                aria-label="বাতিল"
                className="inline-flex h-8 items-center rounded-md bg-[#FEE2E2] px-2.5 text-xs font-bold text-[#B91C1C] hover:bg-[#FECACA] cursor-pointer"
              >
                Reject
              </button>
            </>
          ) : null}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Donation Submissions & Verification"
        description="দাতাদের পাঠানো ম্যানুয়াল অনুদান আবেদন যাচাই, অনুমোদন এবং অভ্যন্তরীণ নোট সংরক্ষণ করুন।"
        badgeText="Mock Verification Queue"
      />

      {/* 5 Required Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatisticsCard
          label="All Donations"
          value={toBengaliDigits(donations.length)}
          icon={HandCoins}
          tone="neutral"
        />
        <StatisticsCard
          label="Pending"
          value={toBengaliDigits(pendingList.length)}
          icon={Clock}
          tone="amber"
        />
        <StatisticsCard
          label="Approved"
          value={toBengaliDigits(approvedList.length)}
          icon={CheckCircle2}
          tone="green"
        />
        <StatisticsCard
          label="Rejected"
          value={toBengaliDigits(rejectedList.length)}
          icon={XCircle}
          tone="red"
        />
        <StatisticsCard
          label="Total Verified Amount"
          value={formatBdt(verifiedAmount)}
          sublabel="শুধুমাত্র Approved মোট"
          icon={Wallet}
          tone="green"
        />
      </div>

      {/* Status Filter Tabs + Search & Dropdowns */}
      <div className="space-y-3 rounded-xl border border-[#DCE5DF] bg-white p-4 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex flex-wrap gap-1.5 rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] p-1">
            {[
              { key: "ALL", label: `All (${toBengaliDigits(donations.length)})` },
              { key: "PENDING", label: `Pending (${toBengaliDigits(pendingList.length)})` },
              { key: "APPROVED", label: `Approved (${toBengaliDigits(approvedList.length)})` },
              { key: "REJECTED", label: `Rejected (${toBengaliDigits(rejectedList.length)})` },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setStatusTab(tab.key as "ALL" | DonationStatus);
                  setPage(1);
                }}
                className={cn(
                  "rounded-md px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer",
                  statusTab === tab.key
                    ? "bg-[#078747] text-white"
                    : "text-[#68746C] hover:text-[#202923]",
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <DateRangePicker
            fromDate={fromDate}
            toDate={toDate}
            onFromDateChange={(v) => {
              setFromDate(v);
              setPage(1);
            }}
            onToDateChange={(v) => {
              setToDate(v);
              setPage(1);
            }}
          />
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <SearchInput
            value={search}
            onChange={(val) => {
              setSearch(val);
              setPage(1);
            }}
            placeholder="দাতার নাম, মোবাইল বা Transaction ID দিয়ে খুঁজুন..."
            className="md:col-span-5"
          />

          <div className="md:col-span-3">
            <FilterDropdown
              value={methodFilter}
              onValueChange={(val) => {
                setMethodFilter(val);
                setPage(1);
              }}
              options={[
                { label: "সকল পেমেন্ট মাধ্যম", value: "all" },
                ...paymentMethods.map((pm) => ({ label: pm.name, value: pm.code })),
              ]}
            />
          </div>

          <div className="md:col-span-4">
            <FilterDropdown
              value={fundFilter}
              onValueChange={(val) => {
                setFundFilter(val);
                setPage(1);
              }}
              options={[
                { label: "সকল অনুদান তহবিল", value: "all" },
                ...funds.map((f) => ({ label: f.nameBn, value: f.id })),
              ]}
            />
          </div>
        </div>
      </div>

      {/* Submissions DataTable */}
      <DataTable
        data={paginated}
        columns={columns}
        keyExtractor={(row) => row.id}
        onRowClick={openDetails}
        footer={
          <Pagination
            currentPage={safePage}
            totalPages={totalPages}
            totalItems={filteredDonations.length}
            onPageChange={setPage}
          />
        }
      />

      {/* Donation Details Drawer */}
      <FormDrawer
        open={Boolean(selectedDonation)}
        onOpenChange={(open) => {
          if (!open) setSelectedId(null);
        }}
        title={selectedDonation ? `অনুদান বিস্তারিত — ${selectedDonation.referenceCode}` : ""}
        description="অনুদানের সকল তথ্য, পেমেন্ট স্ক্রিনশট ও যাচাই নোট পর্যালোচনা করুন।"
        footer={
          selectedDonation && selectedDonation.status === "PENDING" ? (
            <div className="flex flex-wrap items-center justify-end gap-2.5">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className="bg-[#B91C1C] text-white hover:bg-[#991B1B]"
                onClick={() => {
                  setRejectReason("");
                  setRejectTarget(selectedDonation);
                }}
              >
                Reject Donation
              </Button>
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={() => setApproveTarget(selectedDonation)}
              >
                Approve Donation
              </Button>
            </div>
          ) : undefined
        }
      >
        {selectedDonation ? (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#DCE5DF] bg-[#F8FAF8] p-4">
              <div>
                <p className="text-xs text-[#68746C]">বর্তমান অবস্থা</p>
                <div className="mt-1 flex items-center gap-2">
                  <StatusBadge status={selectedDonation.status} />
                  {selectedDonation.status === "APPROVED" ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#078747]">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                      Verified Total-এ অন্তর্ভুক্ত
                    </span>
                  ) : null}
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-[#68746C]">অনুদানের পরিমাণ</p>
                <p className="text-2xl font-extrabold text-[#078747]">
                  {formatBdt(selectedDonation.amount)}
                </p>
              </div>
            </div>

            {selectedDonation.status === "REJECTED" && selectedDonation.rejectionReason ? (
              <div className="rounded-xl border border-[#DC2626]/25 bg-[#FEE2E2]/55 p-4 text-xs text-[#991B1B]">
                <p className="font-bold">বাতিলের কারণ:</p>
                <p className="mt-1">{selectedDonation.rejectionReason}</p>
              </div>
            ) : null}

            <div className="divide-y divide-[#F0F4F1] rounded-xl border border-[#DCE5DF] bg-white px-4 text-sm">
              <div className="flex justify-between gap-4 py-3">
                <span className="text-[#68746C]">দাতার নাম</span>
                <span className="font-bold text-[#202923]">{selectedDonation.donorName}</span>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <span className="text-[#68746C]">মোবাইল নম্বর</span>
                <span className="font-mono font-semibold text-[#202923]">
                  {selectedDonation.mobileNumber}
                </span>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <span className="text-[#68746C]">অনুদান তহবিল</span>
                <span className="text-right font-semibold text-[#202923]">
                  {selectedDonation.donationFundTitle}
                </span>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <span className="text-[#68746C]">পেমেন্ট মাধ্যম</span>
                <span className="font-semibold text-[#202923]">
                  {selectedDonation.paymentMethodName}
                </span>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <span className="text-[#68746C]">প্রেরকের অ্যাকাউন্ট</span>
                <span className="font-mono font-semibold text-[#202923]">
                  {selectedDonation.senderAccount}
                </span>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <span className="text-[#68746C]">Transaction ID</span>
                <span className="font-mono font-bold text-[#078747]">
                  {selectedDonation.transactionId}
                </span>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <span className="text-[#68746C]">জমাদানের তারিখ</span>
                <span className="text-[#202923]">
                  {formatBengaliDate(selectedDonation.submittedAt) ?? selectedDonation.submittedAt}
                </span>
              </div>
              {selectedDonation.donorNote ? (
                <div className="py-3">
                  <span className="block text-xs text-[#68746C]">দাতার মন্তব্য</span>
                  <p className="mt-1 text-sm text-[#202923]">{selectedDonation.donorNote}</p>
                </div>
              ) : null}
            </div>

            <div>
              <p className="mb-2 text-sm font-bold text-[#202923]">Payment Screenshot Preview</p>
              {selectedDonation.screenshotUrl ? (
                <ImagePreview
                  src={selectedDonation.screenshotUrl}
                  alt="পেমেন্ট স্ক্রিনশট"
                  aspectClass="aspect-[16/10]"
                />
              ) : (
                <div className="rounded-xl border border-dashed border-[#DCE5DF] bg-[#F8FAF8] p-6 text-center text-xs text-[#68746C]">
                  কোনো পেমেন্ট স্ক্রিনশট সংযুক্ত করা হয়নি
                </div>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-bold text-[#202923]">
                Internal Admin Notes
              </label>
              <textarea
                rows={3}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="অভ্যন্তরীণ যাচাই সংক্রান্ত নোট লিখুন..."
                className="w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] p-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
              <div className="mt-2 flex justify-end">
                <Button
                  type="button"
                  variant="outlineGreen"
                  size="sm"
                  onClick={() => {
                    updateDonationNotes(selectedDonation.id, noteDraft);
                    pushToast({ title: "অভ্যন্তরীণ নোট সংরক্ষিত হয়েছে", variant: "success" });
                  }}
                >
                  Save Note
                </Button>
              </div>
            </div>
          </div>
        ) : null}
      </FormDrawer>

      {/* Approve Confirmation Dialog */}
      <ConfirmDialog
        open={Boolean(approveTarget)}
        onOpenChange={(open) => {
          if (!open) setApproveTarget(null);
        }}
        title="অনুদান অনুমোদন (Approve) করবেন?"
        description={`${approveTarget?.donorName ?? ""}-এর ${formatBdt(
          approveTarget?.amount ?? 0,
        )} (TrxID: ${approveTarget?.transactionId ?? ""}) যাচাইকৃত হিসেবে অনুমোদিত হবে।`}
        confirmLabel="হ্যাঁ, Approve করুন"
        onConfirm={handleConfirmApprove}
      />

      {/* Reject Confirmation Dialog with Reason */}
      <ConfirmDialog
        open={Boolean(rejectTarget)}
        onOpenChange={(open) => {
          if (!open) setRejectTarget(null);
        }}
        title="অনুদান বাতিল (Reject) করবেন?"
        description={`বাতিলকৃত অনুদান মোট যাচাইকৃত অর্থে যুক্ত হবে না। অনুগ্রহ করে অভ্যন্তরীণ কারণ উল্লেখ করুন।`}
        confirmLabel="হ্যাঁ, Reject করুন"
        variant="danger"
        onConfirm={handleConfirmReject}
      >
        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#202923]">
            অভ্যন্তরীণ বাতিলের কারণ (Internal Rejection Reason)
          </label>
          <textarea
            rows={2}
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            placeholder="যেমন: প্রদত্ত TrxID অ্যাকাউন্ট স্টেটমেন্টের সাথে মেলেনি।"
            className="w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] p-2.5 text-sm focus:border-[#B91C1C] focus:bg-white focus:outline-none"
          />
        </div>
      </ConfirmDialog>
    </div>
  );
}
