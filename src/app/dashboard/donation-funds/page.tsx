"use client";

import { useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Edit3,
  HeartHandshake,
  Plus,
  Sparkles,
  Trash2,
  Wallet,
} from "lucide-react";
import {
  adminDonationFundSchema,
  type AdminDonationFundFormValues,
} from "@/app/dashboard/_validations/dashboard";
import { adminDonationFundService } from "@/app/dashboard/_services/donation-fund.service";
import { useDashboardDataStore } from "@/app/dashboard/_stores/dashboard-data.store";
import { useDashboardUiStore } from "@/app/dashboard/_stores/dashboard-ui.store";
import type { AdminDonationFund } from "@/app/dashboard/_types/donation.types";
import { formatBdt, toBengaliDigits } from "@/lib/utils/format";
import { PageHeader } from "@/app/dashboard/_components/shared/PageHeader";
import { StatisticsCard } from "@/app/dashboard/_components/shared/StatisticsCard";
import { StatusBadge } from "@/app/dashboard/_components/shared/StatusBadge";
import { SearchInput } from "@/app/dashboard/_components/shared/SearchInput";
import { FilterDropdown } from "@/app/dashboard/_components/shared/FilterDropdown";
import { Pagination } from "@/app/dashboard/_components/shared/Pagination";
import { FormDrawer } from "@/app/dashboard/_components/shared/FormDrawer";
import { ConfirmDialog } from "@/app/dashboard/_components/shared/ConfirmDialog";
import { ImageUploader } from "@/app/dashboard/_components/shared/ImageUploader";
import { DataTable, type DataTableColumn } from "@/app/dashboard/_components/tables/DataTable";
import { SafeImage } from "@/components/ui/SafeImage";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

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
    () =>
      funds
        .filter((f) => f.isFeatured)
        .sort((a, b) => a.displayOrder - b.displayOrder),
    [funds],
  );

  const featuredSlotsUsed = featuredFunds.length;

  const {
    register,
    control,
    setValue,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AdminDonationFundFormValues>({
    resolver: zodResolver(adminDonationFundSchema),
    mode: "onTouched",
    defaultValues: {
      nameBn: "",
      nameEn: "",
      slug: "",
      shortDescription: "",
      fullDescription: "",
      coverImageUrl: "/images/story-growth-fund.jpg",
      donationTarget: "",
      isActive: true,
      isPublished: true,
      isDonationEnabled: true,
      isFeatured: false,
      displayOrder: funds.length + 1,
    },
  });

  const coverImageValue = useWatch({ control, name: "coverImageUrl" });

  const openCreateDrawer = () => {
    setEditingFund(null);
    reset({
      nameBn: "",
      nameEn: "",
      slug: "",
      shortDescription: "",
      fullDescription: "",
      coverImageUrl: "/images/story-growth-fund.jpg",
      donationTarget: "",
      isActive: true,
      isPublished: true,
      isDonationEnabled: true,
      isFeatured: false,
      displayOrder: funds.length + 1,
    });
    setDrawerOpen(true);
  };

  const openEditDrawer = (fund: AdminDonationFund) => {
    setEditingFund(fund);
    reset({
      nameBn: fund.nameBn,
      nameEn: fund.nameEn ?? "",
      slug: fund.slug,
      shortDescription: fund.shortDescription,
      fullDescription: fund.fullDescription,
      coverImageUrl: fund.coverImageUrl,
      donationTarget: fund.donationTarget ? String(fund.donationTarget) : "",
      isActive: fund.isActive,
      isPublished: fund.isPublished,
      isDonationEnabled: fund.isDonationEnabled,
      isFeatured: fund.isFeatured,
      displayOrder: fund.displayOrder,
    });
    setDrawerOpen(true);
  };

  const onSubmitFund = async (values: AdminDonationFundFormValues) => {
    const isPromotingNewFeatured =
      values.isFeatured && !(editingFund && editingFund.isFeatured);
    if (isPromotingNewFeatured && featuredSlotsUsed >= 4) {
      pushToast({
        title: "ফিচার্ড ফান্ড সীমা পূর্ণ (সর্বোচ্চ ৪টি)",
        description:
          "হোমপেজে সর্বোচ্চ ৪টি তহবিল ফিচার্ড করা যাবে। নতুন একটি যুক্ত করতে আগে একটি আন-ফিচার করুন।",
        variant: "error",
      });
      return;
    }

    await adminDonationFundService.saveFund(values, editingFund?.id);
    setDrawerOpen(false);
    pushToast({
      title: editingFund ? "তহবিল হালনাগাদ হয়েছে" : "নতুন তহবিল যুক্ত হয়েছে",
      description: `${values.nameBn} ডেমো রিপোজিটরিতে সংরক্ষিত হয়েছে।`,
      variant: "success",
    });
  };

  const handleToggleFeatured = (fund: AdminDonationFund) => {
    if (!fund.isFeatured && featuredSlotsUsed >= 4) {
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
  const paginatedFunds = filteredFunds.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const columns: DataTableColumn<AdminDonationFund>[] = [
    {
      key: "coverImageUrl",
      header: "Fund Image",
      render: (row) => (
        <div className="relative h-11 w-16 overflow-hidden rounded-md border border-[#DCE5DF] bg-[#F8FAF8]">
          <SafeImage
            src={row.coverImageUrl}
            alt={row.nameBn}
            fill
            sizes="64px"
            className="object-cover"
          />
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
        <button
          type="button"
          onClick={() => handleToggleFeatured(row)}
          className="cursor-pointer"
          title="ফিচার্ড অবস্থা পরিবর্তন করুন"
        >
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
        <button
          type="button"
          onClick={() => handleTogglePublished(row)}
          className="cursor-pointer"
        >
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
      render: (row) => (
        <span className="font-mono text-xs font-bold text-[#202923]">
          #{toBengaliDigits(row.displayOrder)}
        </span>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      align: "right",
      render: (row) => (
        <div className="flex items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={() => openEditDrawer(row)}
            aria-label={`${row.nameBn} সম্পাদনা`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#DCE5DF] bg-white text-[#202923] hover:border-[#078747] hover:text-[#078747] cursor-pointer"
          >
            <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setDeleteTarget(row)}
            aria-label={`${row.nameBn} মুছুন`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#DCE5DF] bg-white text-[#B91C1C] hover:border-[#B91C1C]/40 hover:bg-[#FEE2E2]/50 cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Donation Funds"
        description="Manage the foundation's donation campaigns and fundraising categories."
        actions={
          <Button type="button" variant="primary" size="md" onClick={openCreateDrawer}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add New Fund</span>
          </Button>
        }
      />

      {/* 4 Required Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatisticsCard
          label="Total Funds"
          value={toBengaliDigits(funds.length)}
          icon={Wallet}
          tone="green"
        />
        <StatisticsCard
          label="Active Funds"
          value={toBengaliDigits(funds.filter((f) => f.isActive).length)}
          icon={CheckCircle2}
          tone="green"
        />
        <StatisticsCard
          label="Featured Funds"
          value={`${toBengaliDigits(featuredSlotsUsed)} / ৪`}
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

      {/* Homepage Featured Funds Slot Meter & Reorder Box */}
      <div className="rounded-xl border border-[#DCE5DF] bg-white p-4 shadow-2xs sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0F4F1] pb-3">
          <div>
            <h2 className="text-sm font-extrabold text-[#202923]">
              হোমপেজ ফিচার্ড তহবিল স্লট ও ক্রম ({toBengaliDigits(featuredSlotsUsed)} / ৪ ব্যবহৃত)
            </h2>
            <p className="text-xs text-[#68746C]">
              হোমপেজে প্রদর্শিত ৪টি ফিচার্ড তহবিলের ক্রম এখান থেকে সহজেই পরিবর্তন করুন।
            </p>
          </div>
          <span
            className={cn(
              "rounded-md px-2.5 py-1 text-xs font-bold",
              featuredSlotsUsed >= 4
                ? "bg-[#FBF1D4] text-[#7A5400]"
                : "bg-[#DCF2E4] text-[#056B38]",
            )}
          >
            {featuredSlotsUsed >= 4 ? "স্লট পূর্ণ (৪/৪)" : `${4 - featuredSlotsUsed} টি স্লট খালি আছে`}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredFunds.map((item, idx) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-2 rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 py-2.5"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-[#078747]">
                  স্লট #{toBengaliDigits(idx + 1)}
                </p>
                <p className="truncate text-xs font-bold text-[#202923]">{item.nameBn}</p>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => moveFeaturedFund(item.id, "up")}
                  aria-label="উপরে নিন"
                  className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#DCE5DF] bg-white text-[#202923] disabled:opacity-40 cursor-pointer"
                >
                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  disabled={idx === featuredFunds.length - 1}
                  onClick={() => moveFeaturedFund(item.id, "down")}
                  aria-label="নিচে নিন"
                  className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#DCE5DF] bg-white text-[#202923] disabled:opacity-40 cursor-pointer"
                >
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters Toolbar */}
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

        <div className="flex flex-wrap items-center gap-2.5">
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
      </div>

      {/* Funds DataTable */}
      <DataTable
        data={paginatedFunds}
        columns={columns}
        keyExtractor={(row) => row.id}
        sortKey={sortKey}
        sortDirection={sortDir}
        onSort={handleSort}
        footer={
          <Pagination
            currentPage={safePage}
            totalPages={totalPages}
            totalItems={filteredFunds.length}
            onPageChange={setPage}
          />
        }
      />

      {/* Add / Edit Drawer */}
      <FormDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        title={editingFund ? "তহবিল সম্পাদনা করুন" : "নতুন অনুদান তহবিল যুক্ত করুন"}
        description="বাংলা ও ইংরেজি তথ্য, লক্ষ্যমাত্রা এবং হোমপেজ ফিচার্ড অবস্থা নির্ধারণ করুন।"
      >
        <form onSubmit={handleSubmit(onSubmitFund)} noValidate className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-bold text-[#202923]">
              তহবিলের বাংলা নাম <span className="text-[#B91C1C]">*</span>
            </label>
            <input
              type="text"
              {...register("nameBn")}
              className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
            />
            {errors.nameBn ? (
              <p className="mt-1 text-xs font-semibold text-[#B91C1C]">{errors.nameBn.message}</p>
            ) : null}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-bold text-[#202923]">
                English Name (ঐচ্ছিক)
              </label>
              <input
                type="text"
                {...register("nameEn")}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-bold text-[#202923]">
                URL Slug <span className="text-[#B91C1C]">*</span>
              </label>
              <input
                type="text"
                placeholder="clean-water-fund"
                {...register("slug")}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 font-mono text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
              {errors.slug ? (
                <p className="mt-1 text-xs font-semibold text-[#B91C1C]">{errors.slug.message}</p>
              ) : null}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-bold text-[#202923]">
              সংক্ষিপ্ত বিবরণ <span className="text-[#B91C1C]">*</span>
            </label>
            <textarea
              rows={2}
              {...register("shortDescription")}
              className="w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] p-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
            />
            {errors.shortDescription ? (
              <p className="mt-1 text-xs font-semibold text-[#B91C1C]">
                {errors.shortDescription.message}
              </p>
            ) : null}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-bold text-[#202923]">
              বিস্তারিত বিবরণ <span className="text-[#B91C1C]">*</span>
            </label>
            <textarea
              rows={4}
              {...register("fullDescription")}
              className="w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] p-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
            />
            {errors.fullDescription ? (
              <p className="mt-1 text-xs font-semibold text-[#B91C1C]">
                {errors.fullDescription.message}
              </p>
            ) : null}
          </div>

          <ImageUploader
            label="কভার ছবি"
            value={coverImageValue}
            onChange={(val) => setValue("coverImageUrl", val, { shouldValidate: true })}
            error={errors.coverImageUrl?.message}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-bold text-[#202923]">
                অনুদান লক্ষ্যমাত্রা (টাকা, ঐচ্ছিক)
              </label>
              <input
                type="text"
                inputMode="numeric"
                placeholder="যেমন: 500000"
                {...register("donationTarget")}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
              {errors.donationTarget ? (
                <p className="mt-1 text-xs font-semibold text-[#B91C1C]">
                  {errors.donationTarget.message}
                </p>
              ) : null}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-bold text-[#202923]">
                Display Order <span className="text-[#B91C1C]">*</span>
              </label>
              <input
                type="number"
                min={1}
                {...register("displayOrder", { valueAsNumber: true })}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 rounded-xl border border-[#DCE5DF] bg-[#F8FAF8] p-4 sm:grid-cols-2">
            <label className="flex items-center gap-2 text-sm font-semibold text-[#202923] cursor-pointer">
              <input type="checkbox" {...register("isActive")} className="h-4 w-4 accent-[#078747]" />
              <span>Active</span>
            </label>
            <label className="flex items-center gap-2 text-sm font-semibold text-[#202923] cursor-pointer">
              <input type="checkbox" {...register("isPublished")} className="h-4 w-4 accent-[#078747]" />
              <span>Published</span>
            </label>
            <label className="flex items-center gap-2 text-sm font-semibold text-[#202923] cursor-pointer">
              <input
                type="checkbox"
                {...register("isDonationEnabled")}
                className="h-4 w-4 accent-[#078747]"
              />
              <span>Donation Enabled</span>
            </label>
            <label className="flex items-center gap-2 text-sm font-semibold text-[#202923] cursor-pointer">
              <input type="checkbox" {...register("isFeatured")} className="h-4 w-4 accent-[#078747]" />
              <span>Featured on Homepage (সর্বোচ্চ ৪টি)</span>
            </label>
          </div>

          <div className="flex justify-end gap-2.5 border-t border-[#DCE5DF] pt-4">
            <Button type="button" variant="ghost" size="sm" onClick={() => setDrawerOpen(false)}>
              বাতিল
            </Button>
            <Button type="submit" variant="primary" size="md" disabled={isSubmitting}>
              {editingFund ? "আপডেট সংরক্ষণ করুন" : "তহবিল তৈরি করুন"}
            </Button>
          </div>
        </form>
      </FormDrawer>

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
          pushToast({
            title: "তহবিল মুছে ফেলা হয়েছে",
            description: deleteTarget.nameBn,
            variant: "info",
          });
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}
