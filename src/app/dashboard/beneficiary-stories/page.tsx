"use client";

import { useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Edit3, Eye, Plus, ShieldCheck, Trash2 } from "lucide-react";
import {
  adminBeneficiaryStorySchema,
  type AdminBeneficiaryStoryFormValues,
} from "@/app/dashboard/_validations/dashboard";
import { adminBeneficiaryStoryService } from "@/app/dashboard/_services/beneficiary-story.service";
import { useDashboardDataStore } from "@/app/dashboard/_stores/dashboard-data.store";
import { useDashboardUiStore } from "@/app/dashboard/_stores/dashboard-ui.store";
import type { AdminBeneficiaryStory } from "@/app/dashboard/_types/story.types";
import { toBengaliDigits } from "@/lib/utils/format";
import { PageHeader } from "@/app/dashboard/_components/shared/PageHeader";
import { StatusBadge } from "@/app/dashboard/_components/shared/StatusBadge";
import { SearchInput } from "@/app/dashboard/_components/shared/SearchInput";
import { FilterDropdown } from "@/app/dashboard/_components/shared/FilterDropdown";
import { FormDrawer } from "@/app/dashboard/_components/shared/FormDrawer";
import { ConfirmDialog } from "@/app/dashboard/_components/shared/ConfirmDialog";
import { ImagePreview, ImageUploader } from "@/app/dashboard/_components/shared/ImageUploader";
import { DataTable, type DataTableColumn } from "@/app/dashboard/_components/tables/DataTable";
import { SafeImage } from "@/components/ui/SafeImage";
import { Button } from "@/components/ui/Button";

export default function DashboardBeneficiaryStoriesPage() {
  const stories = useDashboardDataStore((s) => s.stories);
  const upsertStory = useDashboardDataStore((s) => s.upsertStory);
  const pushToast = useDashboardUiStore((s) => s.pushToast);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingStory, setEditingStory] = useState<AdminBeneficiaryStory | null>(null);
  const [previewStory, setPreviewStory] = useState<AdminBeneficiaryStory | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminBeneficiaryStory | null>(null);

  const featuredCount = stories.filter((s) => s.isFeatured).length;

  const {
    register,
    control,
    setValue,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AdminBeneficiaryStoryFormValues>({
    resolver: zodResolver(adminBeneficiaryStorySchema),
    mode: "onTouched",
    defaultValues: {
      titleBn: "",
      titleEn: "",
      beneficiaryName: "",
      shortDescription: "",
      fullDescription: "",
      coverImageUrl: "/images/about-community.jpg",
      additionalImagesText: "",
      assistanceInfo: "",
      isPublished: true,
      isFeatured: false,
      displayOrder: stories.length + 1,
      consentConfirmed: false,
    },
  });

  const coverImageValue = useWatch({ control, name: "coverImageUrl" });

  const openCreate = () => {
    setEditingStory(null);
    reset({
      titleBn: "",
      titleEn: "",
      beneficiaryName: "",
      shortDescription: "",
      fullDescription: "",
      coverImageUrl: "/images/about-community.jpg",
      additionalImagesText: "",
      assistanceInfo: "",
      isPublished: true,
      isFeatured: false,
      displayOrder: stories.length + 1,
      consentConfirmed: false,
    });
    setDrawerOpen(true);
  };

  const openEdit = (story: AdminBeneficiaryStory) => {
    setEditingStory(story);
    reset({
      titleBn: story.titleBn,
      titleEn: story.titleEn ?? "",
      beneficiaryName: story.beneficiaryName ?? "",
      shortDescription: story.shortDescription,
      fullDescription: story.fullDescription,
      coverImageUrl: story.coverImageUrl,
      additionalImagesText: story.additionalImages.join(", "),
      assistanceInfo: story.assistanceInfo,
      isPublished: story.isPublished,
      isFeatured: story.isFeatured,
      displayOrder: story.displayOrder,
      consentConfirmed: story.consentConfirmed,
    });
    setDrawerOpen(true);
  };

  const onSubmit = async (values: AdminBeneficiaryStoryFormValues) => {
    const isAddingFeatured = values.isFeatured && !(editingStory && editingStory.isFeatured);
    if (isAddingFeatured && featuredCount >= 4) {
      pushToast({
        title: "হোমপেজ ফিচার্ড গল্পের সীমা পূর্ণ (সর্বোচ্চ ৪টি)",
        description: "হোমপেজে কেবল ৪টি গল্প ফিচার্ড করা যায়।",
        variant: "error",
      });
      return;
    }

    await adminBeneficiaryStoryService.saveStory(values, editingStory?.id);
    setDrawerOpen(false);
    pushToast({
      title: editingStory ? "গল্প হালনাগাদ হয়েছে" : "নতুন গল্প যুক্ত হয়েছে",
      variant: "success",
    });
  };

  const handleToggleFeatured = (story: AdminBeneficiaryStory) => {
    if (!story.isFeatured && featuredCount >= 4) {
      pushToast({
        title: "ফিচার্ড সীমা পূর্ণ (৪/৪)",
        description: "সর্বোচ্চ ৪টি গল্প হোমপেজে ফিচার্ড হতে পারবে।",
        variant: "error",
      });
      return;
    }
    upsertStory({ ...story, isFeatured: !story.isFeatured, updatedAt: new Date().toISOString() });
    pushToast({ title: "ফিচার্ড অবস্থান পরিবর্তন করা হয়েছে", variant: "info" });
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return stories
      .filter((s) => {
        if (filter === "published" && !s.isPublished) return false;
        if (filter === "draft" && s.isPublished) return false;
        if (filter === "featured" && !s.isFeatured) return false;
        if (!q) return true;
        return (
          s.titleBn.toLowerCase().includes(q) ||
          (s.beneficiaryName ?? "").toLowerCase().includes(q) ||
          s.assistanceInfo.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => a.displayOrder - b.displayOrder);
  }, [stories, search, filter]);

  const columns: DataTableColumn<AdminBeneficiaryStory>[] = [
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
      header: "Story Title",
      render: (row) => (
        <div className="max-w-[260px]">
          <p className="line-clamp-1 font-bold text-[#202923]">{row.titleBn}</p>
          <p className="text-xs text-[#68746C]">{row.assistanceInfo}</p>
        </div>
      ),
    },
    {
      key: "beneficiaryName",
      header: "Beneficiary Name",
      render: (row) => (
        <span className="text-xs font-semibold text-[#202923]">
          {row.beneficiaryName || "গোপনীয়তা সংরক্ষিত"}
        </span>
      ),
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
            onClick={() => setPreviewStory(row)}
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
        title="Beneficiary Stories"
        description="উপকারভোগী পরিবারের পরিবর্তনের গল্প এবং সহায়তার প্রভাব পরিচালনা করুন।"
        badgeText={`Featured: ${toBengaliDigits(featuredCount)} / ৪`}
        actions={
          <Button type="button" variant="primary" size="md" onClick={openCreate}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add New Story</span>
          </Button>
        }
      />

      <div className="flex items-start gap-2.5 rounded-xl border border-[#DCE5DF] bg-white p-4 text-xs text-[#68746C]">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#078747]" aria-hidden="true" />
        <p>
          উপকারভোগীর মর্যাদা ও গোপনীয়তা সর্বদা অগ্রাধিকার দিন। সম্মতি নিশ্চিত ছাড়া কোনো গল্প প্রকাশ করা যাবে না এবং হোমপেজে সর্বোচ্চ ৪টি গল্প ফিচার্ড থাকবে।
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="গল্পের শিরোনাম বা উপকারভোগীর নাম খুঁজুন..."
          className="w-full sm:max-w-xs"
        />
        <FilterDropdown
          value={filter}
          onValueChange={setFilter}
          className="w-44"
          options={[
            { label: "সকল গল্প", value: "all" },
            { label: "প্রকাশিত (Published)", value: "published" },
            { label: "খসড়া (Draft)", value: "draft" },
            { label: "হোমপেজ ফিচার্ড", value: "featured" },
          ]}
        />
      </div>

      <DataTable data={filtered} columns={columns} keyExtractor={(row) => row.id} />

      <FormDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        title={editingStory ? "গল্প সম্পাদনা করুন" : "নতুন উপকারভোগী গল্প যুক্ত করুন"}
        description="উপকারভোগীর সম্মতি নিশ্চিত করে মানবিক পরিবর্তনের বিবরণ দিন।"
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
                উপকারভোগীর নাম (গোপনীয়তার জন্য ঐচ্ছিক)
              </label>
              <input
                type="text"
                {...register("beneficiaryName")}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-bold text-[#202923]">
              সহায়তার তথ্য <span className="text-[#B91C1C]">*</span>
            </label>
            <input
              type="text"
              placeholder="যেমন: ৳ ১৮,৫০০ (সেলাই মেশিন ও সুদমুক্ত পুঁজি)"
              {...register("assistanceInfo")}
              className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
            />
            {errors.assistanceInfo ? (
              <p className="mt-1 text-xs font-semibold text-[#B91C1C]">
                {errors.assistanceInfo.message}
              </p>
            ) : null}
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
            label="প্রধান কভার ছবি"
            value={coverImageValue}
            onChange={(val) => setValue("coverImageUrl", val, { shouldValidate: true })}
            error={errors.coverImageUrl?.message}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#202923]">
                অতিরিক্ত ছবির URL (কমা দিয়ে পৃথক, ঐচ্ছিক)
              </label>
              <input
                type="text"
                placeholder="/images/story-growth-fund.jpg"
                {...register("additionalImagesText")}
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

          <div className="space-y-2.5 rounded-xl border border-[#DCE5DF] bg-[#F8FAF8] p-4">
            <label className="flex items-center gap-2 text-sm font-semibold text-[#202923] cursor-pointer">
              <input type="checkbox" {...register("isPublished")} className="h-4 w-4 accent-[#078747]" />
              <span>Published (ওয়েবসাইটে প্রদর্শিত হবে)</span>
            </label>
            <label className="flex items-center gap-2 text-sm font-semibold text-[#202923] cursor-pointer">
              <input type="checkbox" {...register("isFeatured")} className="h-4 w-4 accent-[#078747]" />
              <span>Homepage Featured (সর্বোচ্চ ৪টি)</span>
            </label>
            <label className="flex items-start gap-2 pt-1 text-sm font-bold text-[#078747] cursor-pointer">
              <input
                type="checkbox"
                {...register("consentConfirmed")}
                className="mt-0.5 h-4 w-4 accent-[#078747]"
              />
              <span>উপকারভোগী বা তাঁর পরিবারের লিখিত/মৌখিক সম্মতি নিশ্চিত করা হয়েছে *</span>
            </label>
            {errors.consentConfirmed ? (
              <p className="text-xs font-semibold text-[#B91C1C]">
                {errors.consentConfirmed.message}
              </p>
            ) : null}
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

      {/* Preview Drawer */}
      <FormDrawer
        open={Boolean(previewStory)}
        onOpenChange={(open) => {
          if (!open) setPreviewStory(null);
        }}
        title={previewStory?.titleBn ?? ""}
        description={previewStory?.assistanceInfo}
      >
        {previewStory ? (
          <div className="space-y-4">
            <ImagePreview src={previewStory.coverImageUrl} alt={previewStory.titleBn} />
            <div className="flex flex-wrap gap-2">
              <StatusBadge status={previewStory.isPublished ? "PUBLISHED" : "DRAFT"} />
              {previewStory.isFeatured ? <StatusBadge status="FEATURED" /> : null}
            </div>
            <p className="text-sm font-semibold text-[#202923]">{previewStory.shortDescription}</p>
            <p className="text-sm leading-relaxed text-[#68746C]">{previewStory.fullDescription}</p>
          </div>
        ) : null}
      </FormDrawer>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title="গল্পটি মুছে ফেলবেন?"
        description={`"${deleteTarget?.titleBn ?? ""}" তালিকা থেকে অপসারণ করা হবে।`}
        confirmLabel="হ্যাঁ, মুছে ফেলুন"
        variant="danger"
        onConfirm={async () => {
          if (!deleteTarget) return;
          await adminBeneficiaryStoryService.removeStory(deleteTarget.id);
          pushToast({ title: "গল্প অপসারণ করা হয়েছে", variant: "info" });
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}
