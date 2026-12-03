"use client";

import { useMemo, useState } from "react";
import { Activity, CalendarClock, CheckCircle2, Clock, Plus } from "lucide-react";
import type { AdminActivityFormValues } from "@/app/dashboard/_validations/dashboard";
import { adminActivityService } from "@/app/dashboard/_services";
import { useDashboardDataStore, useDashboardUiStore } from "@/app/dashboard/_stores";
import type { AdminActivity } from "@/app/dashboard/_types";
import { formatBengaliDate, toBengaliDigits } from "@/lib/utils/format";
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
import {
  ActivityFormDrawer,
  ActivityPreviewDrawer,
} from "@/app/dashboard/_components/features/activities/ActivityDrawers";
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

  const handleSubmitActivity = async (values: AdminActivityFormValues) => {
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
        <RowActions
          itemLabel={row.titleBn}
          onPreview={() => setPreviewActivity(row)}
          onEdit={() => {
            setEditingActivity(row);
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
        title="Activities Management"
        description="ফাউন্ডেশনের চলমান, আসন্ন, সম্পন্ন ও আর্কাইভকৃত সকল মানবিক কর্মসূচি পরিচালনা করুন।"
        actions={
          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={() => {
              setEditingActivity(null);
              setDrawerOpen(true);
            }}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Activity</span>
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatisticsCard label="Total Activities" value={toBengaliDigits(activities.length)} icon={Activity} tone="neutral" />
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

      <ActivityFormDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        editingActivity={editingActivity}
        nextOrder={activities.length + 1}
        onSubmitActivity={handleSubmitActivity}
      />

      <ActivityPreviewDrawer activity={previewActivity} onClose={() => setPreviewActivity(null)} />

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
