"use client";

import { useMemo, useState } from "react";
import { Loader2, Pencil, Pin, Plus, Trash2 } from "lucide-react";
import {
  ConfirmationDialog,
  EmptyState,
  ErrorState,
  FormInput,
  FormSelect,
  FormTextarea,
  LoadingSkeleton,
  Modal,
  PageHeader,
  PaginationBar,
  PrimaryButton,
  SearchInput,
  SecondaryButton,
  StatusBadge,
} from "@/components/dashboard/AdminUi";
import type { AdminNotice } from "@/lib/api/foundation-types";
import {
  useCreateAdminNoticeMutation,
  useDeleteAdminNoticeMutation,
  useGetAdminNoticesQuery,
  useUpdateAdminNoticeMutation,
} from "@/store/redux/kjfrApi";
import { useAdminStore } from "@/store/use-admin-store";
import { formatBengaliDate } from "@/lib/utils/format";

const PAGE_SIZE = 8;

export default function DashboardNoticesPage() {
  const { data: notices = [], isLoading, isError, refetch } = useGetAdminNoticesQuery();
  const [createNotice, { isLoading: creating }] = useCreateAdminNoticeMutation();
  const [updateNotice, { isLoading: updating }] = useUpdateAdminNoticeMutation();
  const [deleteNotice, { isLoading: deleting }] = useDeleteAdminNoticeMutation();
  const pushToast = useAdminStore((s) => s.pushToast);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AdminNotice | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminNotice | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const saving = creating || updating;

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("জরুরি বিজ্ঞপ্তি");
  const [summary, setSummary] = useState("");
  const [details, setDetails] = useState("");
  const [isPinned, setIsPinned] = useState(false);
  const [isPublished, setIsPublished] = useState(true);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return notices;
    return notices.filter(
      (n) =>
        n.title.toLowerCase().includes(q) || n.category.toLowerCase().includes(q),
    );
  }, [notices, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const openCreate = () => {
    setFormError(null);
    setEditing(null);
    setTitle("");
    setCategory("জরুরি বিজ্ঞপ্তি");
    setSummary("");
    setDetails("");
    setIsPinned(false);
    setIsPublished(true);
    setOpen(true);
  };

  const openEdit = (item: AdminNotice) => {
    setFormError(null);
    setEditing(item);
    setTitle(item.title);
    setCategory(item.category);
    setSummary(item.summary);
    setDetails(item.details);
    setIsPinned(item.isPinned);
    setIsPublished(item.isPublished);
    setOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    try {
      const payload = {
        title: title.trim(),
        category: category.trim(),
        summary: summary.trim(),
        details: details.trim(),
        isPinned,
        isPublished,
      };
      if (editing) {
        await updateNotice({ id: editing.id, body: payload }).unwrap();
        pushToast({ title: "নোটিশ আপডেট হয়েছে", variant: "success" });
      } else {
        await createNotice(payload).unwrap();
        pushToast({ title: "নতুন নোটিশ প্রকাশিত হয়েছে", variant: "success" });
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
      await deleteNotice(deleteTarget.id).unwrap();
      pushToast({ title: "নোটিশ মুছে ফেলা হয়েছে", variant: "info" });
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
        title="নোটিশ বোর্ড"
        description="ফাউন্ডেশনের জরুরি বিজ্ঞপ্তি, সভা ও ঘোষণা প্রকাশ করুন।"
        action={
          <PrimaryButton type="button" onClick={openCreate}>
            <Plus className="h-4 w-4" />
            <span>নতুন নোটিশ</span>
          </PrimaryButton>
        }
      />

      <SearchInput
        value={search}
        onChange={(v) => {
          setSearch(v);
          setPage(1);
        }}
        placeholder="নোটিশ খুঁজুন..."
      />

      {isLoading ? (
        <LoadingSkeleton rows={4} />
      ) : isError ? (
        <ErrorState description="নোটিশ লোড করা যায়নি।" onRetry={() => void refetch()} />
      ) : paginated.length === 0 ? (
        <EmptyState
          title="কোনো নোটিশ পাওয়া যায়নি"
          description="নতুন নোটিশ যোগ করতে উপরের বাটনে ক্লিক করুন।"
        />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {paginated.map((n) => (
              <div
                key={n.id}
                className="rounded-2xl border border-[#E8EAED] bg-white p-5 shadow-[0_1px_2px_rgba(23,32,42,0.04)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      {n.isPinned ? <Pin className="h-3.5 w-3.5 text-[#B42332]" /> : null}
                      <h3 className="truncate text-base font-bold text-[#17202A]">{n.title}</h3>
                    </div>
                    <p className="text-xs text-[#687385]">
                      {n.category} • {formatBengaliDate(n.publishedAt)}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEdit(n)}
                      aria-label="সম্পাদনা"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8EAED] text-[#17202A] hover:bg-[#F7F8FA] cursor-pointer"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(n)}
                      aria-label="মুছে ফেলুন"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#B42332]/20 text-[#B42332] hover:bg-[#B42332]/5 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <p className="mt-2.5 line-clamp-2 text-xs text-[#687385]">{n.summary}</p>
                <div className="mt-3 flex gap-1.5">
                  <StatusBadge
                    label={n.isPublished ? "Published" : "Draft"}
                    variant={n.isPublished ? "success" : "neutral"}
                  />
                  {n.isPinned ? <StatusBadge label="Pinned" variant="danger" /> : null}
                </div>
              </div>
            ))}
          </div>
          <PaginationBar page={safePage} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}

      <Modal
        open={open}
        title={editing ? "নোটিশ সম্পাদনা" : "নতুন নোটিশ"}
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
          <FormSelect
            label="ক্যাটাগরি"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="জরুরি বিজ্ঞপ্তি">জরুরি বিজ্ঞপ্তি</option>
            <option value="কার্যনির্বাহী সভা">কার্যনির্বাহী সভা</option>
            <option value="বৃত্তি ও ত্রাণ">বৃত্তি ও ত্রাণ</option>
            <option value="আর্থিক স্বচ্ছতা">আর্থিক স্বচ্ছতা</option>
          </FormSelect>
          <FormInput
            label="সংক্ষিপ্ত সারসংক্ষেপ *"
            type="text"
            required
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
          />
          <FormTextarea
            label="বিস্তারিত *"
            required
            rows={4}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          />
          <div className="flex flex-wrap gap-6 text-xs font-semibold text-[#17202A]">
            <label className="flex min-h-[36px] items-center gap-2">
              <input
                type="checkbox"
                checked={isPinned}
                onChange={(e) => setIsPinned(e.target.checked)}
              />
              পিন করা (Pinned)
            </label>
            <label className="flex min-h-[36px] items-center gap-2">
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
              />
              প্রকাশিত (Published)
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
        title="নোটিশ মুছে ফেলুন"
        description={`আপনি কি নিশ্চিতভাবে "${deleteTarget?.title ?? ""}" মুছে ফেলতে চান?`}
        confirmLabel="মুছে ফেলুন"
        loading={deleting}
        onConfirm={() => void handleConfirmDelete()}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
}
