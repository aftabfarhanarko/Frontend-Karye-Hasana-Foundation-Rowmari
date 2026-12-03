"use client";

import { useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Edit3, Eye, LayoutGrid, List, Plus, Trash2 } from "lucide-react";
import {
  adminAdvisorSchema,
  type AdminAdvisorFormValues,
} from "@/app/dashboard/_validations/dashboard";
import { adminAdvisorService } from "@/app/dashboard/_services/advisor.service";
import { useDashboardDataStore } from "@/app/dashboard/_stores/dashboard-data.store";
import { useDashboardUiStore } from "@/app/dashboard/_stores/dashboard-ui.store";
import type { AdminAdvisor } from "@/app/dashboard/_types/advisor.types";
import { toBengaliDigits } from "@/lib/utils/format";
import { PageHeader } from "@/app/dashboard/_components/shared/PageHeader";
import { StatusBadge } from "@/app/dashboard/_components/shared/StatusBadge";
import { SearchInput } from "@/app/dashboard/_components/shared/SearchInput";
import { FilterDropdown } from "@/app/dashboard/_components/shared/FilterDropdown";
import { FormDrawer } from "@/app/dashboard/_components/shared/FormDrawer";
import { ConfirmDialog } from "@/app/dashboard/_components/shared/ConfirmDialog";
import { ImageUploader } from "@/app/dashboard/_components/shared/ImageUploader";
import { DataTable, type DataTableColumn } from "@/app/dashboard/_components/tables/DataTable";
import { SafeImage } from "@/components/ui/SafeImage";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

export default function DashboardAdvisorsPage() {
  const advisors = useDashboardDataStore((s) => s.advisors);
  const upsertAdvisor = useDashboardDataStore((s) => s.upsertAdvisor);
  const pushToast = useDashboardUiStore((s) => s.pushToast);

  const [viewMode, setViewMode] = useState<"table" | "grid">("table");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingAdvisor, setEditingAdvisor] = useState<AdminAdvisor | null>(null);
  const [previewAdvisor, setPreviewAdvisor] = useState<AdminAdvisor | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminAdvisor | null>(null);

  const featuredCount = advisors.filter((a) => a.isFeatured).length;

  const {
    register,
    control,
    setValue,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AdminAdvisorFormValues>({
    resolver: zodResolver(adminAdvisorSchema),
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      designation: "",
      profileImageUrl: "/images/hero-foundation.jpg",
      shortBiography: "",
      detailedBiography: "",
      contactInfo: "",
      isActive: true,
      isPublished: true,
      isFeatured: false,
      displayOrder: advisors.length + 1,
    },
  });

  const profileImageValue = useWatch({ control, name: "profileImageUrl" });

  const openCreate = () => {
    setEditingAdvisor(null);
    reset({
      fullName: "",
      designation: "",
      profileImageUrl: "/images/hero-foundation.jpg",
      shortBiography: "",
      detailedBiography: "",
      contactInfo: "",
      isActive: true,
      isPublished: true,
      isFeatured: false,
      displayOrder: advisors.length + 1,
    });
    setDrawerOpen(true);
  };

  const openEdit = (advisor: AdminAdvisor) => {
    setEditingAdvisor(advisor);
    reset({
      fullName: advisor.fullName,
      designation: advisor.designation,
      profileImageUrl: advisor.profileImageUrl,
      shortBiography: advisor.shortBiography,
      detailedBiography: advisor.detailedBiography,
      contactInfo: advisor.contactInfo ?? "",
      isActive: advisor.isActive,
      isPublished: advisor.isPublished,
      isFeatured: advisor.isFeatured,
      displayOrder: advisor.displayOrder,
    });
    setDrawerOpen(true);
  };

  const onSubmit = async (values: AdminAdvisorFormValues) => {
    const isAddingFeatured =
      values.isFeatured && !(editingAdvisor && editingAdvisor.isFeatured);
    if (isAddingFeatured && featuredCount >= 4) {
      pushToast({
        title: "হোমপেজ ফিচার্ড উপদেষ্টা সীমা পূর্ণ (সর্বোচ্চ ৪ জন)",
        description: "হোমপেজে ৪ জনের বেশি উপদেষ্টা ফিচার্ড করা যাবে না।",
        variant: "error",
      });
      return;
    }

    await adminAdvisorService.saveAdvisor(values, editingAdvisor?.id);
    setDrawerOpen(false);
    pushToast({
      title: editingAdvisor ? "উপদেষ্টা তথ্য হালনাগাদ হয়েছে" : "নতুন উপদেষ্টা যুক্ত হয়েছেন",
      variant: "success",
    });
  };

  const handleToggleFeatured = (advisor: AdminAdvisor) => {
    if (!advisor.isFeatured && featuredCount >= 4) {
      pushToast({
        title: "ফিচার্ড সীমা পূর্ণ (৪/৪)",
        description: "সর্বোচ্চ ৪ জন উপদেষ্টা হোমপেজে ফিচার্ড হতে পারবেন।",
        variant: "error",
      });
      return;
    }
    upsertAdvisor({ ...advisor, isFeatured: !advisor.isFeatured, updatedAt: new Date().toISOString() });
    pushToast({ title: "ফিচার্ড অবস্থান পরিবর্তন করা হয়েছে", variant: "info" });
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return advisors
      .filter((a) => {
        if (filter === "active" && !a.isActive) return false;
        if (filter === "featured" && !a.isFeatured) return false;
        if (filter === "inactive" && a.isActive) return false;
        if (!q) return true;
        return (
          a.fullName.toLowerCase().includes(q) ||
          a.designation.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => a.displayOrder - b.displayOrder);
  }, [advisors, search, filter]);

  const columns: DataTableColumn<AdminAdvisor>[] = [
    {
      key: "profileImageUrl",
      header: "Profile",
      render: (row) => (
        <div className="relative h-11 w-11 overflow-hidden rounded-full border border-[#DCE5DF]">
          <SafeImage src={row.profileImageUrl} alt={row.fullName} fill sizes="44px" className="object-cover" />
        </div>
      ),
    },
    {
      key: "fullName",
      header: "Full Name",
      render: (row) => (
        <div>
          <p className="font-bold text-[#202923]">{row.fullName}</p>
          <p className="text-xs text-[#078747] font-semibold">{row.designation}</p>
        </div>
      ),
    },
    {
      key: "shortBiography",
      header: "Short Biography",
      render: (row) => (
        <p className="line-clamp-2 max-w-[260px] text-xs text-[#68746C]">{row.shortBiography}</p>
      ),
    },
    {
      key: "isActive",
      header: "Active",
      render: (row) => <StatusBadge status={row.isActive ? "ACTIVE" : "INACTIVE"} />,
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
      key: "displayOrder",
      header: "Order",
      align: "center",
      render: (row) => <span className="font-mono text-xs font-bold">#{toBengaliDigits(row.displayOrder)}</span>,
    },
    {
      key: "actions",
      header: "Actions",
      align: "right",
      render: (row) => (
        <div className="flex items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={() => setPreviewAdvisor(row)}
            aria-label="প্রোফাইল প্রিভিউ"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#DCE5DF] bg-white text-[#078747] cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => openEdit(row)}
            aria-label="সম্পাদনা"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#DCE5DF] bg-white text-[#202923] cursor-pointer"
          >
            <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setDeleteTarget(row)}
            aria-label="মুছুন"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#DCE5DF] bg-white text-[#B91C1C] cursor-pointer"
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
        title="Advisors Directory"
        description="সম্মানিত উপদেষ্টামণ্ডলীর প্রোফাইল, জীবনী এবং হোমপেজের ৪টি ফিচার্ড স্লট ব্যবস্থাপনা করুন।"
        badgeText={`Featured: ${toBengaliDigits(featuredCount)} / ৪`}
        actions={
          <Button type="button" variant="primary" size="md" onClick={openCreate}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Advisor</span>
          </Button>
        }
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="উপদেষ্টার নাম বা পদবি খুঁজুন..."
          className="w-full sm:max-w-xs"
        />

        <div className="flex items-center gap-2.5">
          <FilterDropdown
            value={filter}
            onValueChange={setFilter}
            className="w-44"
            options={[
              { label: "সব উপদেষ্টা", value: "all" },
              { label: "সক্রিয় (Active)", value: "active" },
              { label: "হোমপেজ ফিচার্ড", value: "featured" },
              { label: "নিষ্ক্রিয়", value: "inactive" },
            ]}
          />

          <div className="inline-flex rounded-lg border border-[#DCE5DF] bg-white p-0.5">
            <button
              type="button"
              onClick={() => setViewMode("table")}
              aria-label="টেবিল ভিউ"
              className={cn(
                "rounded-md p-2 cursor-pointer",
                viewMode === "table" ? "bg-[#DCF2E4] text-[#078747]" : "text-[#68746C]",
              )}
            >
              <List className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="গ্রিড ভিউ"
              className={cn(
                "rounded-md p-2 cursor-pointer",
                viewMode === "grid" ? "bg-[#DCF2E4] text-[#078747]" : "text-[#68746C]",
              )}
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {viewMode === "table" ? (
        <DataTable data={filtered} columns={columns} keyExtractor={(row) => row.id} />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((advisor) => (
            <div
              key={advisor.id}
              className="flex flex-col rounded-xl border border-[#DCE5DF] bg-white p-5 shadow-2xs"
            >
              <div className="flex items-center gap-3.5">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#078747]/30">
                  <SafeImage
                    src={advisor.profileImageUrl}
                    alt={advisor.fullName}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-base font-bold text-[#202923]">{advisor.fullName}</h3>
                  <p className="truncate text-xs font-semibold text-[#078747]">
                    {advisor.designation}
                  </p>
                </div>
              </div>

              <p className="mt-3 flex-1 text-xs leading-relaxed text-[#68746C]">
                {advisor.shortBiography}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#F0F4F1] pt-3">
                <div className="flex gap-1.5">
                  <StatusBadge status={advisor.isActive ? "ACTIVE" : "INACTIVE"} />
                  {advisor.isFeatured ? <StatusBadge status="FEATURED" /> : null}
                </div>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => setPreviewAdvisor(advisor)}
                    className="rounded border border-[#DCE5DF] p-1.5 text-[#078747] cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openEdit(advisor)}
                    className="rounded border border-[#DCE5DF] p-1.5 text-[#202923] cursor-pointer"
                  >
                    <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <FormDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        title={editingAdvisor ? "উপদেষ্টা তথ্য সম্পাদনা" : "নতুন উপদেষ্টা যুক্ত করুন"}
        description="নাম, পদবি, জীবনী ও হোমপেজ ফিচার্ড অবস্থান নির্ধারণ করুন।"
      >
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-bold text-[#202923]">
                পূর্ণ নাম <span className="text-[#B91C1C]">*</span>
              </label>
              <input
                type="text"
                {...register("fullName")}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
              {errors.fullName ? (
                <p className="mt-1 text-xs font-semibold text-[#B91C1C]">{errors.fullName.message}</p>
              ) : null}
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-bold text-[#202923]">
                পদবি (Designation) <span className="text-[#B91C1C]">*</span>
              </label>
              <input
                type="text"
                {...register("designation")}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <ImageUploader
            label="প্রোফাইল ছবি"
            value={profileImageValue}
            onChange={(val) => setValue("profileImageUrl", val, { shouldValidate: true })}
            error={errors.profileImageUrl?.message}
          />

          <div>
            <label className="mb-1.5 block text-sm font-bold text-[#202923]">
              সংক্ষিপ্ত পরিচিতি <span className="text-[#B91C1C]">*</span>
            </label>
            <textarea
              rows={2}
              {...register("shortBiography")}
              className="w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] p-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-bold text-[#202923]">
              বিস্তারিত পরিচিতি <span className="text-[#B91C1C]">*</span>
            </label>
            <textarea
              rows={4}
              {...register("detailedBiography")}
              className="w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] p-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#202923]">
                যোগাযোগ তথ্য (ঐচ্ছিক)
              </label>
              <input
                type="text"
                {...register("contactInfo")}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#202923]">Display Order</label>
              <input
                type="number"
                min={1}
                {...register("displayOrder", { valueAsNumber: true })}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 rounded-xl border border-[#DCE5DF] bg-[#F8FAF8] p-4 sm:grid-cols-3">
            <label className="flex items-center gap-2 text-sm font-semibold text-[#202923] cursor-pointer">
              <input type="checkbox" {...register("isActive")} className="h-4 w-4 accent-[#078747]" />
              <span>Active</span>
            </label>
            <label className="flex items-center gap-2 text-sm font-semibold text-[#202923] cursor-pointer">
              <input type="checkbox" {...register("isPublished")} className="h-4 w-4 accent-[#078747]" />
              <span>Published</span>
            </label>
            <label className="flex items-center gap-2 text-sm font-semibold text-[#202923] cursor-pointer">
              <input type="checkbox" {...register("isFeatured")} className="h-4 w-4 accent-[#078747]" />
              <span>Featured (সর্বোচ্চ ৪)</span>
            </label>
          </div>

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
        open={Boolean(previewAdvisor)}
        onOpenChange={(open) => {
          if (!open) setPreviewAdvisor(null);
        }}
        title={previewAdvisor?.fullName ?? ""}
        description={previewAdvisor?.designation}
      >
        {previewAdvisor ? (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="relative h-20 w-20 overflow-hidden rounded-full border-2 border-[#078747]/30">
                <SafeImage
                  src={previewAdvisor.profileImageUrl}
                  alt={previewAdvisor.fullName}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div className="space-y-1.5">
                <StatusBadge status={previewAdvisor.isActive ? "ACTIVE" : "INACTIVE"} />
                {previewAdvisor.contactInfo ? (
                  <p className="text-xs text-[#68746C]">{previewAdvisor.contactInfo}</p>
                ) : null}
              </div>
            </div>
            <p className="text-sm font-semibold text-[#202923]">{previewAdvisor.shortBiography}</p>
            <p className="text-sm leading-relaxed text-[#68746C]">
              {previewAdvisor.detailedBiography}
            </p>
          </div>
        ) : null}
      </FormDrawer>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title="উপদেষ্টা প্রোফাইল মুছে ফেলবেন?"
        description={`"${deleteTarget?.fullName ?? ""}" তালিকা থেকে অপসারণ করা হবে।`}
        confirmLabel="হ্যাঁ, মুছে ফেলুন"
        variant="danger"
        onConfirm={async () => {
          if (!deleteTarget) return;
          await adminAdvisorService.removeAdvisor(deleteTarget.id);
          pushToast({ title: "উপদেষ্টা অপসারণ করা হয়েছে", variant: "info" });
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}
