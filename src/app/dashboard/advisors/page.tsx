"use client";

import { useMemo, useState } from "react";
import { LayoutGrid, List, Plus } from "lucide-react";
import type { AdminAdvisorFormValues } from "@/app/dashboard/_validations/dashboard";
import { adminAdvisorService } from "@/app/dashboard/_services";
import { useDashboardDataStore, useDashboardUiStore } from "@/app/dashboard/_stores";
import type { AdminAdvisor } from "@/app/dashboard/_types";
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
  AdvisorFormDrawer,
  AdvisorPreviewDrawer,
} from "@/app/dashboard/_components/features/advisors/AdvisorDrawers";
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

  const handleSubmitAdvisor = async (values: AdminAdvisorFormValues) => {
    const isAddingFeatured = values.isFeatured && !(editingAdvisor && editingAdvisor.isFeatured);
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
        return a.fullName.toLowerCase().includes(q) || a.designation.toLowerCase().includes(q);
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
          <p className="text-xs font-semibold text-[#078747]">{row.designation}</p>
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
        <RowActions
          itemLabel={row.fullName}
          onPreview={() => setPreviewAdvisor(row)}
          onEdit={() => {
            setEditingAdvisor(row);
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
        title="Advisors Directory"
        description="সম্মানিত উপদেষ্টামণ্ডলীর প্রোফাইল, জীবনী এবং হোমপেজের ৪টি ফিচার্ড স্লট ব্যবস্থাপনা করুন।"
        badgeText={`Featured: ${toBengaliDigits(featuredCount)} / ৪`}
        actions={
          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={() => {
              setEditingAdvisor(null);
              setDrawerOpen(true);
            }}
          >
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
                <RowActions
                  itemLabel={advisor.fullName}
                  onPreview={() => setPreviewAdvisor(advisor)}
                  onEdit={() => {
                    setEditingAdvisor(advisor);
                    setDrawerOpen(true);
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      <AdvisorFormDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        editingAdvisor={editingAdvisor}
        nextOrder={advisors.length + 1}
        onSubmitAdvisor={handleSubmitAdvisor}
      />

      <AdvisorPreviewDrawer advisor={previewAdvisor} onClose={() => setPreviewAdvisor(null)} />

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
