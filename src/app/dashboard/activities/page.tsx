"use client";

import { useMemo, useState } from "react";
import { Activity, CheckCircle2, ImageIcon, Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import {
  ActionMenu,
  ConfirmationDialog,
  DataTable,
  EmptyState,
  ErrorState,
  FilterDropdown,
  FormInput,
  FormSection,
  FormSelect,
  FormTextarea,
  ImageUploadField,
  LoadingSkeleton,
  Modal,
  PageHeader,
  PaginationBar,
  PrimaryButton,
  SearchInput,
  SecondaryButton,
  StatCard,
  StatusBadge,
  TableToolbar,
  ViewModeToggle,
} from "@/components/dashboard/AdminUi";
import type { ActivityStatus, AdminActivity } from "@/lib/api/admin";
import {
  useCreateAdminActivityMutation,
  useDeleteAdminActivityMutation,
  useGetAdminActivitiesQuery,
  useUpdateAdminActivityMutation,
} from "@/store/redux/kjfrApi";
import { useAdminStore } from "@/store/use-admin-store";
import { formatBengaliDate, toBengaliDigits } from "@/lib/utils/format";

const PAGE_SIZE = 8;

export default function DashboardActivitiesPage() {
  const { data: activities = [], isLoading, isError, refetch } = useGetAdminActivitiesQuery();
  const [createActivity, { isLoading: creating }] = useCreateAdminActivityMutation();
  const [updateActivity, { isLoading: updating }] = useUpdateAdminActivityMutation();
  const [deleteActivity, { isLoading: deleting }] = useDeleteAdminActivityMutation();
  const pushToast = useAdminStore((s) => s.pushToast);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [viewMode, setViewMode] = useState<"card" | "table">("table");
  const [page, setPage] = useState(1);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AdminActivity | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminActivity | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const saving = creating || updating;

  const [title, setTitle] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [description, setDescription] = useState("");
  const [coverImageUrl, setCoverImageUrl] = useState("");
  const [location, setLocation] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [status, setStatus] = useState<ActivityStatus>("ONGOING");
  const [isPublished, setIsPublished] = useState(true);
  const [displayOrder, setDisplayOrder] = useState(1);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return activities.filter((a) => {
      if (statusFilter !== "ALL" && a.status !== statusFilter) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        (a.location ?? "").toLowerCase().includes(q)
      );
    });
  }, [activities, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const openCreate = () => {
    setFormError(null);
    setEditing(null);
    setTitle("");
    setShortDescription("");
    setDescription("");
    setCoverImageUrl("");
    setLocation("");
    setStartDate("");
    setEndDate("");
    setStatus("ONGOING");
    setIsPublished(true);
    setDisplayOrder(activities.length + 1);
    setOpen(true);
  };

  const openEdit = (item: AdminActivity) => {
    setFormError(null);
    setEditing(item);
    setTitle(item.title);
    setShortDescription(item.shortDescription ?? "");
    setDescription(item.description);
    setCoverImageUrl(item.coverImageUrl ?? "");
    setLocation(item.location ?? "");
    setStartDate(item.startDate ? item.startDate.slice(0, 10) : "");
    setEndDate(item.endDate ? item.endDate.slice(0, 10) : "");
    setStatus(item.status);
    setIsPublished(item.isPublished);
    setDisplayOrder(item.displayOrder);
    setOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    try {
      const payload = {
        title: title.trim(),
        shortDescription: shortDescription.trim() || null,
        description: description.trim(),
        coverImageUrl: coverImageUrl.trim() || null,
        location: location.trim() || null,
        startDate: startDate ? new Date(startDate).toISOString() : null,
        endDate: endDate ? new Date(endDate).toISOString() : null,
        status,
        isPublished,
        displayOrder: Math.max(0, Number(displayOrder) || 0),
      };
      if (editing) {
        await updateActivity({ id: editing.id, body: payload }).unwrap();
        pushToast({ title: "কার্যক্রম আপডেট হয়েছে", variant: "success" });
      } else {
        await createActivity(payload).unwrap();
        pushToast({ title: "নতুন কার্যক্রম যুক্ত হয়েছে", variant: "success" });
      }
      setOpen(false);
    } catch (err) {
      const msg =
        typeof err === "object" && err !== null && "message" in err
          ? String((err as { message: string }).message)
          : "সংরক্ষণ ব্যর্থ হয়েছে";
      setFormError(msg);
      pushToast({ title: "সংরক্ষণ ব্যর্থ হয়েছে", description: msg, variant: "error" });
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteActivity(deleteTarget.id).unwrap();
      pushToast({ title: "কার্যক্রম মুছে ফেলা হয়েছে", variant: "info" });
      setDeleteTarget(null);
    } catch (err) {
      pushToast({
        title: "মুছে ফেলা ব্যর্থ হয়েছে",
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
        breadcrumb={[{ label: "কার্যক্রম ম্যানেজমেন্ট" }]}
        title="কার্যক্রম ম্যানেজমেন্ট"
        description="ফাউন্ডেশনের চলমান, আসন্ন ও সম্পন্ন মানবিক কার্যক্রম পরিচালনা করুন।"
        action={
          <PrimaryButton type="button" onClick={openCreate}>
            <Plus className="h-4 w-4" />
            <span>নতুন কার্যক্রম</span>
          </PrimaryButton>
        }
      />

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
        <StatCard
          label="মোট কার্যক্রম"
          value={toBengaliDigits(activities.length)}
          icon={<Activity className="h-4.5 w-4.5" />}
          tone="neutral"
        />
        <StatCard
          label="চলমান (Ongoing)"
          value={toBengaliDigits(activities.filter((a) => a.status === "ONGOING").length)}
          icon={<Activity className="h-4.5 w-4.5" />}
          tone="green"
        />
        <StatCard
          label="প্রকাশিত"
          value={toBengaliDigits(activities.filter((a) => a.isPublished).length)}
          icon={<CheckCircle2 className="h-4.5 w-4.5" />}
          tone="red"
        />
      </div>

      <TableToolbar
        search={
          <SearchInput
            value={search}
            onChange={(v) => {
              setSearch(v);
              setPage(1);
            }}
            placeholder="কার্যক্রম বা স্থান খুঁজুন..."
          />
        }
        filters={
          <FilterDropdown
            label="কার্যক্রম স্ট্যাটাস"
            value={statusFilter}
            onChange={(v) => {
              setStatusFilter(v);
              setPage(1);
            }}
            options={[
              { value: "ALL", label: "সব কার্যক্রম" },
              { value: "ONGOING", label: "Ongoing" },
              { value: "UPCOMING", label: "Upcoming" },
              { value: "COMPLETED", label: "Completed" },
              { value: "ARCHIVED", label: "Archived" },
            ]}
          />
        }
        actions={<ViewModeToggle value={viewMode} onChange={setViewMode} />}
      />

      {isLoading ? (
        <LoadingSkeleton rows={4} />
      ) : isError ? (
        <ErrorState
          description="কার্যক্রম তালিকা লোড করা যায়নি।"
          onRetry={() => void refetch()}
        />
      ) : paginated.length === 0 ? (
        <EmptyState
          title="কোনো কার্যক্রম পাওয়া যায়নি"
          description="নতুন কার্যক্রম যুক্ত করতে উপরের বাটনে ক্লিক করুন।"
        />
      ) : (
        <>
          {viewMode === "card" ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {paginated.map((a) => (
                <div key={a.id} className="rounded-[12px] border border-[#E8ECE8] bg-white p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      {a.coverImageUrl ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={a.coverImageUrl}
                          alt={a.title}
                          className="h-14 w-16 shrink-0 rounded-lg border border-[#E8ECE8] object-cover"
                        />
                      ) : (
                        <div className="flex h-14 w-16 shrink-0 items-center justify-center rounded-lg border border-[#E8ECE8] bg-[#F8F9F7] text-[#69736D]">
                          <ImageIcon className="h-5 w-5" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <h3 className="line-clamp-1 text-[14.5px] font-semibold text-[#202923]">
                          {a.title}
                        </h3>
                        <p className="text-[12px] text-[#69736D]">{a.location || "রৌমারী"}</p>
                      </div>
                    </div>
                    <ActionMenu
                      items={[
                        {
                          label: "সম্পাদনা",
                          icon: <Pencil className="h-3.5 w-3.5" />,
                          onClick: () => openEdit(a),
                        },
                        {
                          label: "মুছে ফেলুন",
                          icon: <Trash2 className="h-3.5 w-3.5" />,
                          tone: "danger",
                          onClick: () => setDeleteTarget(a),
                        },
                      ]}
                    />
                  </div>
                  <p className="mt-2.5 line-clamp-2 text-[12.5px] text-[#69736D]">
                    {a.shortDescription || a.description}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-1.5">
                    <StatusBadge
                      label={a.status}
                      variant={
                        a.status === "ONGOING"
                          ? "success"
                          : a.status === "UPCOMING"
                            ? "info"
                            : "neutral"
                      }
                    />
                    <StatusBadge
                      label={a.isPublished ? "Published" : "Draft"}
                      variant={a.isPublished ? "success" : "neutral"}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <DataTable minWidth="min-w-[700px]">
              <thead>
                <tr className="border-b border-[#E8ECE8] bg-[#F7F8F6] text-[12px] font-semibold text-[#69736D]">
                  <th className="px-4 py-3">কার্যক্রমের শিরোনাম</th>
                  <th className="px-4 py-3">স্থান</th>
                  <th className="px-4 py-3">তারিখ</th>
                  <th className="px-4 py-3">স্ট্যাটাস</th>
                  <th className="px-4 py-3">প্রকাশনা</th>
                  <th className="px-4 py-3 text-right">অ্যাকশন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8ECE8]">
                {paginated.map((a) => (
                  <tr key={a.id} className="transition-colors hover:bg-[#F5F7F4]">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {a.coverImageUrl ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={a.coverImageUrl}
                            alt={a.title}
                            className="h-9 w-11 shrink-0 rounded-lg border border-[#E8ECE8] object-cover"
                          />
                        ) : (
                          <div className="flex h-9 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E8ECE8] bg-[#F8F9F7] text-[#69736D]">
                            <ImageIcon className="h-4 w-4" />
                          </div>
                        )}
                        <p className="max-w-[260px] truncate font-semibold text-[#202923]">
                          {a.title}
                        </p>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[12.5px] text-[#69736D]">
                      {a.location || "রৌমারী"}
                    </td>
                    <td className="px-4 py-3 text-[12px] text-[#69736D]">
                      {a.startDate ? formatBengaliDate(a.startDate) : "—"}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge
                        label={a.status}
                        variant={
                          a.status === "ONGOING"
                            ? "success"
                            : a.status === "UPCOMING"
                              ? "info"
                              : "neutral"
                        }
                      />
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge
                        label={a.isPublished ? "Published" : "Draft"}
                        variant={a.isPublished ? "success" : "neutral"}
                      />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <ActionMenu
                        items={[
                          {
                            label: "সম্পাদনা",
                            icon: <Pencil className="h-3.5 w-3.5" />,
                            onClick: () => openEdit(a),
                          },
                          {
                            label: "মুছে ফেলুন",
                            icon: <Trash2 className="h-3.5 w-3.5" />,
                            tone: "danger",
                            onClick: () => setDeleteTarget(a),
                          },
                        ]}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </DataTable>
          )}

          <PaginationBar
            page={safePage}
            totalPages={totalPages}
            totalItems={filtered.length}
            onPageChange={setPage}
          />
        </>
      )}

      <Modal
        open={open}
        title={editing ? "কার্যক্রম সম্পাদনা" : "নতুন কার্যক্রম"}
        onClose={() => setOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          {formError ? (
            <div className="rounded-[10px] border border-[#780107]/25 bg-[#780107]/[0.06] px-3.5 py-2.5 text-[12.5px] font-semibold text-[#780107]">
              {formError}
            </div>
          ) : null}

          <FormSection title="মৌলিক তথ্য ও বিবরণ">
            <FormInput
              label="কার্যক্রমের শিরোনাম *"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <FormInput
              label="সংক্ষিপ্ত সারসংক্ষেপ"
              type="text"
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
            />
            <FormTextarea
              label="বিস্তারিত বিবরণ *"
              required
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </FormSection>

          <FormSection title="ছবি, স্থান ও তারিখ">
            <ImageUploadField
              label="কভার ছবি"
              value={coverImageUrl}
              onChange={setCoverImageUrl}
              folder="activities"
            />
            <div className="grid gap-3.5 sm:grid-cols-2">
              <FormInput
                label="স্থান"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
              <FormSelect
                label="স্ট্যাটাস"
                value={status}
                onChange={(e) => setStatus(e.target.value as ActivityStatus)}
              >
                <option value="ONGOING">ONGOING</option>
                <option value="UPCOMING">UPCOMING</option>
                <option value="COMPLETED">COMPLETED</option>
                <option value="ARCHIVED">ARCHIVED</option>
              </FormSelect>
              <FormInput
                label="শুরুর তারিখ"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
              <FormInput
                label="শেষ তারিখ"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
          </FormSection>

          <FormSection title="প্রকাশনা সেটিংস">
            <div className="flex flex-wrap items-center gap-6">
              <div className="w-28">
                <FormInput
                  label="Order"
                  type="number"
                  value={displayOrder}
                  onChange={(e) => setDisplayOrder(Number(e.target.value))}
                />
              </div>
              <label className="mt-5 flex min-h-[36px] items-center gap-2 text-[12.5px] font-semibold text-[#202923]">
                <input
                  type="checkbox"
                  checked={isPublished}
                  onChange={(e) => setIsPublished(e.target.checked)}
                />
                Published
              </label>
            </div>
          </FormSection>

          <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
            <SecondaryButton type="button" onClick={() => setOpen(false)}>
              বাতিল
            </SecondaryButton>
            <PrimaryButton type="submit" disabled={saving}>
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              <span>সংরক্ষণ করুন</span>
            </PrimaryButton>
          </div>
        </form>
      </Modal>

      <ConfirmationDialog
        open={Boolean(deleteTarget)}
        title="কার্যক্রম মুছে ফেলুন"
        description={`আপনি কি নিশ্চিতভাবে "${deleteTarget?.title ?? ""}" কার্যক্রমটি মুছে ফেলতে চান?`}
        confirmLabel="মুছে ফেলুন"
        loading={deleting}
        onConfirm={() => void handleConfirmDelete()}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
}
