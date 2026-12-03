"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, HeartHandshake, Plus, Sparkles, Wallet } from "lucide-react";
import type { AdminDonationFundFormValues } from "@/app/dashboard/_validations/dashboard";
import { adminDonationFundService } from "@/app/dashboard/_services";
import { useDashboardDataStore, useDashboardUiStore } from "@/app/dashboard/_stores";
import type { AdminDonationFund } from "@/app/dashboard/_types";
import { formatBdt, toBengaliDigits } from "@/lib/utils/format";
import {
  ConfirmDialog,
  FilterDropdown,
  PageHeader,
  Pagination,
  RowActions,
  SearchInput,
  StatisticsCard,
  StatusBadge,
} from "@/app/dashboard/_components/shared";
import { DataTable, type DataTableColumn } from "@/app/dashboard/_components/tables/DataTable";
import { FeaturedFundsPanel } from "@/app/dashboard/_components/features/donation-funds/FeaturedFundsPanel";
import { DonationFundFormDrawer } from "@/app/dashboard/_components/features/donation-funds/DonationFundFormDrawer";
import { SafeImage } from "@/components/ui/SafeImage";
import { Button } from "@/components/ui/Button";

const PAGE_SIZE = 5;

export default function DashboardDonationFundsPage() {
  const funds = useDashboardDataStore((s) => s.funds);
  const upsertFund = useDashboardDataStore((s) => s.upsertFund);
  const moveFeaturedFund = useDashboardDataStore((s) => s.moveFeaturedFund);
  const pushToast = useDashboardUiStore((s) => s.pushToast);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortKey, setSortKey] = useState("displayOrder");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(1);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingFund, setEditingFund] = useState<AdminDonationFund | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminDonationFund | null>(null);

  const featuredFunds = useMemo(
    () => funds.filter((f) => f.isFeatured).sort((a, b) => a.displayOrder - b.displayOrder),
    [funds],
  );

  const handleSubmitFund = async (values: AdminDonationFundFormValues) => {
    const isPromoting = values.isFeatured && !(editingFund && editingFund.isFeatured);
    if (isPromoting && featuredFunds.length >= 4) {
      pushToast({
        title: "ফিচার্ড ফান্ড সীমা পূর্ণ (সর্বোচ্চ ৪টি)",
        description: "হোমপেজে সর্বোচ্চ ৪টি তহবিল ফিচার্ড করা যাবে।",
        variant: "error",
      });
      return;
    }

    await adminDonationFundService.saveFund(values, editingFund?.id);
    setDrawerOpen(false);
    pushToast({
      title: editingFund ? "তহবিল হালনাগাদ হয়েছে" : "নতুন তহবিল যুক্ত হয়েছে",
      description: values.nameBn,
      variant: "success",
    });
  };

  const handleToggleFeatured = (fund: AdminDonationFund) => {
    if (!fund.isFeatured && featuredFunds.length >= 4) {
      pushToast({
        title: "হোমপেজ ফিচার্ড সীমা পূর্ণ (৪/৪)",
        description: "হোমপেজে ৪টির বেশি তহবিল ফিচার্ড করা যাবে না।",
        variant: "error",
      });
      return;
    }
    upsertFund({ ...fund, isFeatured: !fund.isFeatured, updatedAt: new Date().toISOString() });
    pushToast({
      title: !fund.isFeatured ? "হোমপেজে ফিচার্ড করা হয়েছে" : "ফিচার্ড তালিকা থেকে সরানো হয়েছে",
      variant: "info",
    });
  };

  const handleTogglePublished = (fund: AdminDonationFund) => {
    upsertFund({ ...fund, isPublished: !fund.isPublished, updatedAt: new Date().toISOString() });
    pushToast({
      title: !fund.isPublished ? "তহবিল প্রকাশিত হয়েছে" : "খসড়া (Draft) করা হয়েছে",
      variant: "info",
    });
  };

  const filteredFunds = useMemo(() => {
    const q = search.trim().toLowerCase();
    return funds
      .filter((f) => {
        if (statusFilter === "active" && !f.isActive) return false;
        if (statusFilter === "featured" && !f.isFeatured) return false;
        if (statusFilter === "draft" && f.isPublished) return false;
        if (!q) return true;
        return (
          f.nameBn.toLowerCase().includes(q) ||
          (f.nameEn ?? "").toLowerCase().includes(q) ||
          f.slug.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        const mult = sortDir === "asc" ? 1 : -1;
        if (sortKey === "nameBn") return a.nameBn.localeCompare(b.nameBn) * mult;
        if (sortKey === "donationTarget") {
          return ((a.donationTarget ?? 0) - (b.donationTarget ?? 0)) * mult;
        }
        return (a.displayOrder - b.displayOrder) * mult;
      });
  }, [funds, search, statusFilter, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filteredFunds.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedFunds = filteredFunds.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const columns: DataTableColumn<AdminDonationFund>[] = [
    {
      key: "coverImageUrl",
      header: "Fund Image",
      render: (row) => (
        <div className="relative h-11 w-16 overflow-hidden rounded-md border border-[#DCE5DF] bg-[#F8FAF8]">
          <SafeImage src={row.coverImageUrl} alt={row.nameBn} fill sizes="64px" className="object-cover" />
        </div>
      ),
    },
    {
      key: "nameBn",
      header: "Fund Name",
      sortable: true,
      render: (row) => (
        <div className="max-w-[230px]">
          <p className="font-bold text-[#202923]">{row.nameBn}</p>
          {row.nameEn ? <p className="text-xs text-[#68746C]">{row.nameEn}</p> : null}
        </div>
      ),
    },
    {
      key: "slug",
      header: "Slug",
      render: (row) => (
        <span className="rounded bg-[#F8FAF8] px-2 py-0.5 font-mono text-xs text-[#68746C]">
          {row.slug}
        </span>
      ),
    },
    {
      key: "donationTarget",
      header: "Donation Target",
      sortable: true,
      align: "right",
      render: (row) => (
        <div className="text-right tabular-nums">
          <p className="font-bold text-[#202923]">
            {row.donationTarget ? formatBdt(row.donationTarget) : "উন্মুক্ত"}
          </p>
          <p className="text-[11px] text-[#078747]">সংগৃহীত: {formatBdt(row.raisedAmount)}</p>
        </div>
      ),
    },
    {
      key: "isFeatured",
      header: "Featured",
      render: (row) => (
        <button type="button" onClick={() => handleToggleFeatured(row)} className="cursor-pointer">
          <StatusBadge
            status={row.isFeatured ? "FEATURED" : "INACTIVE"}
            label={row.isFeatured ? "Featured (Home)" : "Standard"}
          />
        </button>
      ),
    },
    {
      key: "isDonationEnabled",
      header: "Donation",
      render: (row) => (
        <StatusBadge
          status={row.isDonationEnabled ? "ACTIVE" : "INACTIVE"}
          label={row.isDonationEnabled ? "Enabled" : "Disabled"}
        />
      ),
    },
    {
      key: "isPublished",
      header: "Publication",
      render: (row) => (
        <button type="button" onClick={() => handleTogglePublished(row)} className="cursor-pointer">
          <StatusBadge
            status={row.isPublished ? "PUBLISHED" : "DRAFT"}
            label={row.isPublished ? "Published" : "Draft"}
          />
        </button>
      ),
    },
    {
      key: "displayOrder",
      header: "Order",
      sortable: true,
      align: "center",
      render: (row) => <span className="font-mono text-xs font-bold">#{toBengaliDigits(row.displayOrder)}</span>,
    },
    {
      key: "actions",
      header: "Actions",
      align: "right",
      render: (row) => (
        <RowActions
          itemLabel={row.nameBn}
          onEdit={() => {
            setEditingFund(row);
            setDrawerOpen(true);
          }}
          onDelete={() => setDeleteTarget(row)}
        />
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Donation Funds"
        description="Manage the foundation's donation campaigns and fundraising categories."
        actions={
          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={() => {
              setEditingFund(null);
              setDrawerOpen(true);
            }}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add New Fund</span>
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatisticsCard label="Total Funds" value={toBengaliDigits(funds.length)} icon={Wallet} tone="green" />
        <StatisticsCard
          label="Active Funds"
          value={toBengaliDigits(funds.filter((f) => f.isActive).length)}
          icon={CheckCircle2}
          tone="green"
        />
        <StatisticsCard
          label="Featured Funds"
          value={`${toBengaliDigits(featuredFunds.length)} / ৪`}
          sublabel="হোমপেজে সর্বোচ্চ ৪টি স্লট"
          icon={Sparkles}
          tone="amber"
        />
        <StatisticsCard
          label="Donation Enabled Funds"
          value={toBengaliDigits(funds.filter((f) => f.isDonationEnabled).length)}
          icon={HeartHandshake}
          tone="green"
        />
      </div>

      <FeaturedFundsPanel featuredFunds={featuredFunds} onMove={moveFeaturedFund} />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          value={search}
          onChange={(val) => {
            setSearch(val);
            setPage(1);
          }}
          placeholder="তহবিলের নাম বা স্লাগ দিয়ে খুঁজুন..."
          className="w-full sm:max-w-xs"
        />
        <FilterDropdown
          value={statusFilter}
          onValueChange={(val) => {
            setStatusFilter(val);
            setPage(1);
          }}
          className="w-44"
          options={[
            { label: "সব তহবিল", value: "all" },
            { label: "সক্রিয় তহবিল", value: "active" },
            { label: "হোমপেজ ফিচার্ড", value: "featured" },
            { label: "খসড়া (Draft)", value: "draft" },
          ]}
        />
      </div>

      <DataTable
        data={paginatedFunds}
        columns={columns}
        keyExtractor={(row) => row.id}
        sortKey={sortKey}
        sortDirection={sortDir}
        onSort={(key) => {
          if (sortKey === key) setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
          else {
            setSortKey(key);
            setSortDir("asc");
          }
        }}
        footer={
          <Pagination
            currentPage={safePage}
            totalPages={totalPages}
            totalItems={filteredFunds.length}
            onPageChange={setPage}
          />
        }
      />

      <DonationFundFormDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        editingFund={editingFund}
        nextOrder={funds.length + 1}
        onSubmitFund={handleSubmitFund}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title="তহবিল মুছে ফেলবেন?"
        description={`"${deleteTarget?.nameBn ?? ""}" ডেমো তালিকা থেকে মুছে ফেলা হবে।`}
        confirmLabel="হ্যাঁ, মুছে ফেলুন"
        variant="danger"
        onConfirm={async () => {
          if (!deleteTarget) return;
          await adminDonationFundService.removeFund(deleteTarget.id);
          pushToast({ title: "তহবিল মুছে ফেলা হয়েছে", description: deleteTarget.nameBn, variant: "info" });
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}
