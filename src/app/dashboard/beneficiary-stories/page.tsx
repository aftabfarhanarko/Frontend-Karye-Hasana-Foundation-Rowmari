"use client";

import { useMemo, useState } from "react";
import { Plus, ShieldCheck } from "lucide-react";
import type { AdminBeneficiaryStoryFormValues } from "@/app/dashboard/_validations/dashboard";
import { adminBeneficiaryStoryService } from "@/app/dashboard/_services";
import { useDashboardDataStore, useDashboardUiStore } from "@/app/dashboard/_stores";
import type { AdminBeneficiaryStory } from "@/app/dashboard/_types";
import { toBengaliDigits } from "@/lib/utils/format";
import {
  ConfirmDialog,
  FilterDropdown,
  PageHeader,
  RowActions,
  SearchInput,
  StatusBadge,
} from "@/app/dashboard/_components/shared";
import { DataTable, type DataTableColumn } from "@/app/dashboard/_components/tables/DataTable";
import {
  StoryFormDrawer,
  StoryPreviewDrawer,
} from "@/app/dashboard/_components/features/beneficiary-stories/StoryDrawers";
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

  const handleSubmitStory = async (values: AdminBeneficiaryStoryFormValues) => {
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
        <RowActions
          itemLabel={row.titleBn}
          onPreview={() => setPreviewStory(row)}
          onEdit={() => {
            setEditingStory(row);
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
        title="Beneficiary Stories"
        description="উপকারভোগী পরিবারের পরিবর্তনের গল্প এবং সহায়তার প্রভাব পরিচালনা করুন।"
        badgeText={`Featured: ${toBengaliDigits(featuredCount)} / ৪`}
        actions={
          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={() => {
              setEditingStory(null);
              setDrawerOpen(true);
            }}
          >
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

      <StoryFormDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        editingStory={editingStory}
        nextOrder={stories.length + 1}
        onSubmitStory={handleSubmitStory}
      />

      <StoryPreviewDrawer story={previewStory} onClose={() => setPreviewStory(null)} />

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
