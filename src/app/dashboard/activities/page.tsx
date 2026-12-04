"use client";

import { useMemo, useState } from "react";
import { ImageIcon, Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import {
  ConfirmationDialog,
  EmptyState,
  ErrorState,
  FilterDropdown,
  FormInput,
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
  StatusBadge,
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

const PAGE_SIZE = 8;

export default function DashboardActivitiesPage() {
  const { data: activities = [], isLoading, isError, refetch } = useGetAdminActivitiesQuery();
  const [createActivity, { isLoading: creating }] = useCreateAdminActivityMutation();
  const [updateActivity, { isLoading: updating }] = useUpdateAdminActivityMutation();
  const [deleteActivity, { isLoading: deleting }] = useDeleteAdminActivityMutation();
  const pushToast = useAdminStore((s) => s.pushToast);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [viewMode, setViewMode] = useState<"card" | "table">("card");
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
        title="কার্যক্রম ম্যানেজমেন্ট"
        description="ফাউন্ডেশনের চলমান, আসন্ন ও সম্পন্ন কার্যক্রম পরিচালনা করুন।"
        action={
          <PrimaryButton type="button" onClick={openCreate}>
            <Plus className="h-4 w-4" />
            <span>নতুন কার্যক্রম</span>
          </PrimaryButton>
        }
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          value={search}
          onChange={(v) => {
            setSearch(v);
            setPage(1);
          }}
          placeholder="কার্যক্রম বা স্থান খুঁজুন..."
        />
        <div className="flex flex-wrap items-center gap-2">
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
          <ViewModeToggle value={viewMode} onChange={setViewMode} />
        </div>
      </div>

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
                <div
                  key={a.id}
                  className="rounded-2xl border border-[#E8EAED] bg-white p-5 shadow-[0_1px_2px_rgba(23,32,42,0.04)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      {a.coverImageUrl ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={a.coverImageUrl}
                          alt={a.title}
                          className="h-12 w-12 shrink-0 rounded-xl border border-[#E8EAED] object-cover"
                        />
                      ) : (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E8EAED] bg-[#F7F8FA] text-[#687385]">
                          <ImageIcon className="h-5 w-5" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <h3 className="truncate text-base font-bold text-[#17202A]">{a.title}</h3>
                        <p className="truncate text-xs text-[#687385]">
                          {a.location || "রৌমারী, কুড়িগ্রাম"}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(a)}
                        aria-label="সম্পাদনা"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8EAED] text-[#17202A] hover:bg-[#F7F8FA] cursor-pointer"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(a)}
                        aria-label="মুছে ফেলুন"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#B42332]/20 text-[#B42332] hover:bg-[#B42332]/5 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <p className="mt-2.5 line-clamp-2 text-xs text-[#687385]">
                    {a.shortDescription || a.description}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <StatusBadge label={a.status} variant="info" />
                    <StatusBadge
                      label={a.isPublished ? "Published" : "Draft"}
                      variant={a.isPublished ? "success" : "neutral"}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-[#E8EAED] bg-white shadow-[0_1px_2px_rgba(23,32,42,0.04)]">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E8EAED] bg-[#F7F8FA] text-xs text-[#687385]">
                    <th className="px-4 py-3.5 font-semibold">কার্যক্রম</th>
                    <th className="px-4 py-3.5 font-semibold">স্থান</th>
                    <th className="px-4 py-3.5 font-semibold">অবস্থা</th>
                    <th className="px-4 py-3.5 text-right font-semibold">অ্যাকশন</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8EAED]/70">
                  {paginated.map((a) => (
                    <tr key={a.id} className="hover:bg-[#F7F8FA]/60">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {a.coverImageUrl ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={a.coverImageUrl}
                              alt={a.title}
                              className="h-10 w-10 shrink-0 rounded-lg border border-[#E8EAED] object-cover"
                            />
                          ) : (
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E8EAED] bg-[#F7F8FA] text-[#687385]">
                              <ImageIcon className="h-4 w-4" />
                            </div>
                          )}
                          <span className="font-semibold text-[#17202A]">{a.title}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs text-[#687385]">
                        {a.location || "রৌমারী, কুড়িগ্রাম"}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1.5">
                          <StatusBadge label={a.status} variant="info" />
                          <StatusBadge
                            label={a.isPublished ? "Published" : "Draft"}
                            variant={a.isPublished ? "success" : "neutral"}
                          />
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEdit(a)}
                            aria-label="সম্পাদনা"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8EAED] text-[#17202A] hover:bg-[#F7F8FA] cursor-pointer"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(a)}
                            aria-label="মুছে ফেলুন"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#B42332]/20 text-[#B42332] hover:bg-[#B42332]/5 cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <PaginationBar page={safePage} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}

      <Modal
        open={open}
        title={editing ? "কার্যক্রম সম্পাদনা" : "নতুন কার্যক্রম"}
        onClose={() => setOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          {formError ? (
            <div className="rounded-xl border border-[#B42332]/25 bg-[#B42332]/5 px-3.5 py-2.5 text-xs font-semibold text-[#B42332]">
              {formError}
            </div>
          ) : null}

          <FormInput
            label="শিরোনাম *"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <FormSelect
              label="অবস্থা *"
              value={status}
              onChange={(e) => setStatus(e.target.value as ActivityStatus)}
            >
              <option value="ONGOING">ONGOING</option>
              <option value="UPCOMING">UPCOMING</option>
              <option value="COMPLETED">COMPLETED</option>
              <option value="ARCHIVED">ARCHIVED</option>
            </FormSelect>
            <FormInput
              label="স্থান"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
            <FormInput
              label="শুরুর তারিখ"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
            <FormInput
              label="সমাপ্তির তারিখ"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>

          <FormInput
            label="সংক্ষিপ্ত বিবরণ"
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

          <ImageUploadField
            label="কভার ছবি"
            value={coverImageUrl}
            onChange={setCoverImageUrl}
            folder="activities"
          />

          <div className="flex flex-wrap items-center gap-6">
            <div className="w-32">
              <FormInput
                label="Order"
                type="number"
                value={displayOrder}
                onChange={(e) => setDisplayOrder(Number(e.target.value))}
              />
            </div>
            <label className="mt-5 flex min-h-[36px] items-center gap-2 text-xs font-semibold text-[#17202A]">
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
              />
              Published
            </label>
          </div>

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
        description={`আপনি কি নিশ্চিতভাবে "${deleteTarget?.title ?? ""}" মুছে ফেলতে চান?`}
        confirmLabel="মুছে ফেলুন"
        loading={deleting}
        onConfirm={() => void handleConfirmDelete()}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
}
