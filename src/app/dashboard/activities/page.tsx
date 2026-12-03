"use client";

import { useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Activity, CalendarClock, CheckCircle2, Clock, Edit3, Eye, Plus, Trash2 } from "lucide-react";
import {
  adminActivitySchema,
  type AdminActivityFormValues,
} from "@/app/dashboard/_validations/dashboard";
import { adminActivityService } from "@/app/dashboard/_services/activity.service";
import { useDashboardDataStore } from "@/app/dashboard/_stores/dashboard-data.store";
import { useDashboardUiStore } from "@/app/dashboard/_stores/dashboard-ui.store";
import type { AdminActivity, AdminActivityStatus } from "@/app/dashboard/_types/activity.types";
import { formatBengaliDate, toBengaliDigits } from "@/lib/utils/format";
import { PageHeader } from "@/app/dashboard/_components/shared/PageHeader";
import { StatisticsCard } from "@/app/dashboard/_components/shared/StatisticsCard";
import { StatusBadge } from "@/app/dashboard/_components/shared/StatusBadge";
import { SearchInput } from "@/app/dashboard/_components/shared/SearchInput";
import { FilterDropdown } from "@/app/dashboard/_components/shared/FilterDropdown";
import { Pagination } from "@/app/dashboard/_components/shared/Pagination";
import { FormDrawer } from "@/app/dashboard/_components/shared/FormDrawer";
import { ConfirmDialog } from "@/app/dashboard/_components/shared/ConfirmDialog";
import { ImagePreview, ImageUploader } from "@/app/dashboard/_components/shared/ImageUploader";
import { DataTable, type DataTableColumn } from "@/app/dashboard/_components/tables/DataTable";
import { SafeImage } from "@/components/ui/SafeImage";
import { Button } from "@/components/ui/Button";

const PAGE_SIZE = 5;

export default function DashboardActivitiesPage() {
  const activities = useDashboardDataStore((s) => s.activities);
  const pushToast = useDashboardUiStore((s) => s.pushToast);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingActivity, setEditingActivity] = useState<AdminActivity | null>(null);
  const [previewActivity, setPreviewActivity] = useState<AdminActivity | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminActivity | null>(null);

  const {
    register,
    control,
    setValue,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AdminActivityFormValues>({
    resolver: zodResolver(adminActivitySchema),
    mode: "onTouched",
    defaultValues: {
      titleBn: "",
      titleEn: "",
      shortDescription: "",
      fullDescription: "",
      coverImageUrl: "/images/hero-foundation.jpg",
      galleryImagesText: "",
      startDate: "2026-12-10",
      endDate: "",
      location: "",
      activityStatus: "ONGOING",
      isPublished: true,
      displayOrder: activities.length + 1,
    },
  });

  const coverImageValue = useWatch({ control, name: "coverImageUrl" });
  const statusSelectValue = useWatch({ control, name: "activityStatus" });

  const openCreate = () => {
    setEditingActivity(null);
    reset({
      titleBn: "",
      titleEn: "",
      shortDescription: "",
      fullDescription: "",
      coverImageUrl: "/images/hero-foundation.jpg",
      galleryImagesText: "",
      startDate: "2026-12-10",
      endDate: "",
      location: "",
      activityStatus: "ONGOING",
      isPublished: true,
      displayOrder: activities.length + 1,
    });
    setDrawerOpen(true);
  };

  const openEdit = (act: AdminActivity) => {
    setEditingActivity(act);
    reset({
      titleBn: act.titleBn,
      titleEn: act.titleEn ?? "",
      shortDescription: act.shortDescription,
      fullDescription: act.fullDescription,
      coverImageUrl: act.coverImageUrl,
      galleryImagesText: act.galleryImages.join(", "),
      startDate: act.startDate,
      endDate: act.endDate ?? "",
      location: act.location ?? "",
      activityStatus: act.activityStatus,
      isPublished: act.isPublished,
      displayOrder: act.displayOrder,
    });
    setDrawerOpen(true);
  };

  const onSubmit = async (values: AdminActivityFormValues) => {
    await adminActivityService.saveActivity(values, editingActivity?.id);
    setDrawerOpen(false);
    pushToast({
      title: editingActivity ? "কার্যক্রম হালনাগাদ হয়েছে" : "নতুন কার্যক্রম যুক্ত হয়েছে",
      variant: "success",
    });
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return activities
      .filter((item) => {
        if (statusFilter !== "all" && item.activityStatus !== statusFilter) return false;
        if (!q) return true;
        return (
          item.titleBn.toLowerCase().includes(q) ||
          (item.location ?? "").toLowerCase().includes(q)
        );
      })
      .sort((a, b) => a.displayOrder - b.displayOrder);
  }, [activities, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const columns: DataTableColumn<AdminActivity>[] = [
    {
      key: "coverImageUrl",
      header: "Cover Image",
      render: (row) => (
        <div className="relative h-11 w-16 overflow-hidden rounded-md border border-[#DCE5DF]">
          <SafeImage src={row.coverImageUrl} alt={row.titleBn} fill sizes="64px" className="object-cover" />
        </div>
      ),
    },
    {
      key: "titleBn",
      header: "Activity Title",
      render: (row) => (
        <div className="max-w-[260px]">
          <p className="line-clamp-1 font-bold text-[#202923]">{row.titleBn}</p>
          {row.location ? <p className="text-xs text-[#68746C]">{row.location}</p> : null}
        </div>
      ),
    },
    {
      key: "startDate",
      header: "Start Date",
      render: (row) => (
        <span className="text-xs text-[#202923]">
          {formatBengaliDate(row.startDate) ?? row.startDate}
        </span>
      ),
    },
    {
      key: "endDate",
      header: "End Date",
      render: (row) => (
        <span className="text-xs text-[#68746C]">
          {row.endDate ? formatBengaliDate(row.endDate) ?? row.endDate : "চলমান"}
        </span>
      ),
    },
    {
      key: "activityStatus",
      header: "Activity Status",
      render: (row) => <StatusBadge status={row.activityStatus} />,
    },
    {
      key: "isPublished",
      header: "Publication",
      render: (row) => (
        <StatusBadge
          status={row.isPublished ? "PUBLISHED" : "DRAFT"}
          label={row.isPublished ? "Published" : "Draft"}
        />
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
            onClick={() => setPreviewActivity(row)}
            aria-label="প্রিভিউ"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#DCE5DF] bg-white text-[#078747] hover:bg-[#DCF2E4]/40 cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => openEdit(row)}
            aria-label="সম্পাদনা"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#DCE5DF] bg-white text-[#202923] hover:border-[#078747] cursor-pointer"
          >
            <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setDeleteTarget(row)}
            aria-label="মুছুন"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#DCE5DF] bg-white text-[#B91C1C] hover:bg-[#FEE2E2]/50 cursor-pointer"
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
        title="Activities Management"
        description="ফাউন্ডেশনের চলমান, আসন্ন, সম্পন্ন ও আর্কাইভকৃত সকল মানবিক কর্মসূচি পরিচালনা করুন।"
        actions={
          <Button type="button" variant="primary" size="md" onClick={openCreate}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Activity</span>
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatisticsCard
          label="Total Activities"
          value={toBengaliDigits(activities.length)}
          icon={Activity}
          tone="neutral"
        />
        <StatisticsCard
          label="Ongoing"
          value={toBengaliDigits(activities.filter((a) => a.activityStatus === "ONGOING").length)}
          icon={Clock}
          tone="green"
        />
        <StatisticsCard
          label="Upcoming"
          value={toBengaliDigits(activities.filter((a) => a.activityStatus === "UPCOMING").length)}
          icon={CalendarClock}
          tone="amber"
        />
        <StatisticsCard
          label="Completed"
          value={toBengaliDigits(activities.filter((a) => a.activityStatus === "COMPLETED").length)}
          icon={CheckCircle2}
          tone="green"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          value={search}
          onChange={(val) => {
            setSearch(val);
            setPage(1);
          }}
          placeholder="কার্যক্রমের শিরোনাম বা স্থান খুঁজুন..."
          className="w-full sm:max-w-xs"
        />
        <FilterDropdown
          value={statusFilter}
          onValueChange={(val) => {
            setStatusFilter(val);
            setPage(1);
          }}
          className="w-48"
          options={[
            { label: "সব কার্যক্রম", value: "all" },
            { label: "ONGOING", value: "ONGOING" },
            { label: "UPCOMING", value: "UPCOMING" },
            { label: "COMPLETED", value: "COMPLETED" },
            { label: "ARCHIVED", value: "ARCHIVED" },
          ]}
        />
      </div>

      <DataTable
        data={paginated}
        columns={columns}
        keyExtractor={(row) => row.id}
        footer={
          <Pagination
            currentPage={safePage}
            totalPages={totalPages}
            totalItems={filtered.length}
            onPageChange={setPage}
          />
        }
      />

      <FormDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        title={editingActivity ? "কার্যক্রম সম্পাদনা" : "নতুন কার্যক্রম যুক্ত করুন"}
        description="তারিখ, অবস্থান, ছবির গ্যালারি এবং প্রকাশনা অবস্থা নির্ধারণ করুন।"
      >
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-bold text-[#202923]">
              বাংলা শিরোনাম <span className="text-[#B91C1C]">*</span>
            </label>
            <input
              type="text"
              {...register("titleBn")}
              className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
            />
            {errors.titleBn ? (
              <p className="mt-1 text-xs font-semibold text-[#B91C1C]">{errors.titleBn.message}</p>
            ) : null}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-bold text-[#202923]">
                English Title (ঐচ্ছিক)
              </label>
              <input
                type="text"
                {...register("titleEn")}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-bold text-[#202923]">
                কার্যক্রমের অবস্থা <span className="text-[#B91C1C]">*</span>
              </label>
              <FilterDropdown
                value={statusSelectValue}
                onValueChange={(val) =>
                  setValue("activityStatus", val as AdminActivityStatus, { shouldValidate: true })
                }
                options={[
                  { label: "ONGOING", value: "ONGOING" },
                  { label: "UPCOMING", value: "UPCOMING" },
                  { label: "COMPLETED", value: "COMPLETED" },
                  { label: "ARCHIVED", value: "ARCHIVED" },
                ]}
              />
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
          </div>

          <ImageUploader
            label="কভার ছবি"
            value={coverImageValue}
            onChange={(val) => setValue("coverImageUrl", val, { shouldValidate: true })}
            error={errors.coverImageUrl?.message}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#202923]">
                শুরুর তারিখ <span className="text-[#B91C1C]">*</span>
              </label>
              <input
                type="date"
                {...register("startDate")}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#202923]">
                সমাপ্তির তারিখ (ঐচ্ছিক)
              </label>
              <input
                type="date"
                {...register("endDate")}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
              {errors.endDate ? (
                <p className="mt-1 text-xs font-semibold text-[#B91C1C]">{errors.endDate.message}</p>
              ) : null}
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#202923]">
                অবস্থান (Location)
              </label>
              <input
                type="text"
                {...register("location")}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#202923]">
                গ্যালারি ছবির URL (কমা দিয়ে পৃথক)
              </label>
              <input
                type="text"
                {...register("galleryImagesText")}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-xs focus:border-[#078747] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#202923]">
                Display Order
              </label>
              <input
                type="number"
                min={1}
                {...register("displayOrder", { valueAsNumber: true })}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <label className="flex items-center gap-2 rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3.5 py-2.5 text-sm font-semibold text-[#202923] cursor-pointer">
            <input type="checkbox" {...register("isPublished")} className="h-4 w-4 accent-[#078747]" />
            <span>Published (পাবলিক ওয়েবসাইটে দৃশ্যমান)</span>
          </label>

          <div className="flex justify-end gap-2.5 border-t border-[#DCE5DF] pt-4">
            <Button type="button" variant="ghost" size="sm" onClick={() => setDrawerOpen(false)}>
              বাতিল
            </Button>
            <Button type="submit" variant="primary" size="md" disabled={isSubmitting}>
              সংরক্ষণ করুন
            </Button>
          </div>
        </form>
      </FormDrawer>

      <FormDrawer
        open={Boolean(previewActivity)}
        onOpenChange={(open) => {
          if (!open) setPreviewActivity(null);
        }}
        title={previewActivity?.titleBn ?? ""}
        description={previewActivity?.location}
      >
        {previewActivity ? (
          <div className="space-y-4">
            <ImagePreview src={previewActivity.coverImageUrl} alt={previewActivity.titleBn} />
            <div className="flex flex-wrap gap-2">
              <StatusBadge status={previewActivity.activityStatus} />
              <StatusBadge status={previewActivity.isPublished ? "PUBLISHED" : "DRAFT"} />
            </div>
            <p className="text-sm font-semibold text-[#202923]">{previewActivity.shortDescription}</p>
            <p className="text-sm leading-relaxed text-[#68746C]">
              {previewActivity.fullDescription}
            </p>
          </div>
        ) : null}
      </FormDrawer>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title="কার্যক্রম মুছে ফেলবেন?"
        description={`"${deleteTarget?.titleBn ?? ""}" তালিকা থেকে মুছে ফেলা হবে।`}
        confirmLabel="হ্যাঁ, মুছে ফেলুন"
        variant="danger"
        onConfirm={async () => {
          if (!deleteTarget) return;
          await adminActivityService.removeActivity(deleteTarget.id);
          pushToast({ title: "কার্যক্রম মুছে ফেলা হয়েছে", variant: "info" });
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}
