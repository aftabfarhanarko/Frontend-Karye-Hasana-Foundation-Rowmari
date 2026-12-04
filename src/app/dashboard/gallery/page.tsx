"use client";

import { useMemo, useState } from "react";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import {
  ConfirmationDialog,
  EmptyState,
  ErrorState,
  FormInput,
  ImageUploadField,
  LoadingSkeleton,
  Modal,
  PageHeader,
  PaginationBar,
  PrimaryButton,
  SearchInput,
  SecondaryButton,
  StatusBadge,
} from "@/components/dashboard/AdminUi";
import type { AdminGalleryItem } from "@/lib/api/foundation-types";
import {
  useCreateAdminGalleryMutation,
  useDeleteAdminGalleryMutation,
  useGetAdminGalleryQuery,
  useUpdateAdminGalleryMutation,
} from "@/store/redux/kjfrApi";
import { useAdminStore } from "@/store/use-admin-store";

const PAGE_SIZE = 9;

export default function DashboardGalleryPage() {
  const { data: items = [], isLoading, isError, refetch } = useGetAdminGalleryQuery();
  const [createItem, { isLoading: creating }] = useCreateAdminGalleryMutation();
  const [updateItem, { isLoading: updating }] = useUpdateAdminGalleryMutation();
  const [deleteItem, { isLoading: deleting }] = useDeleteAdminGalleryMutation();
  const pushToast = useAdminStore((s) => s.pushToast);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AdminGalleryItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminGalleryItem | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const saving = creating || updating;

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("কার্যক্রম");
  const [caption, setCaption] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [displayOrder, setDisplayOrder] = useState(1);
  const [isPublished, setIsPublished] = useState(true);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) => i.title.toLowerCase().includes(q) || i.category.toLowerCase().includes(q),
    );
  }, [items, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const openCreate = () => {
    setFormError(null);
    setEditing(null);
    setTitle("");
    setCategory("কার্যক্রম");
    setCaption("");
    setImageUrl("");
    setDisplayOrder(items.length + 1);
    setIsPublished(true);
    setOpen(true);
  };

  const openEdit = (item: AdminGalleryItem) => {
    setFormError(null);
    setEditing(item);
    setTitle(item.title);
    setCategory(item.category);
    setCaption(item.caption ?? "");
    setImageUrl(item.imageUrl);
    setDisplayOrder(item.displayOrder);
    setIsPublished(item.isPublished);
    setOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!imageUrl.trim()) {
      setFormError("অনুগ্রহ করে একটি ছবি আপলোড করুন।");
      return;
    }
    try {
      const payload = {
        title: title.trim(),
        category: category.trim(),
        caption: caption.trim() || null,
        imageUrl: imageUrl.trim(),
        displayOrder: Math.max(0, Number(displayOrder) || 0),
        isPublished,
      };
      if (editing) {
        await updateItem({ id: editing.id, body: payload }).unwrap();
        pushToast({ title: "ছবি আপডেট হয়েছে", variant: "success" });
      } else {
        await createItem(payload).unwrap();
        pushToast({ title: "নতুন ছবি যুক্ত হয়েছে", variant: "success" });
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
      await deleteItem(deleteTarget.id).unwrap();
      pushToast({ title: "ছবি মুছে ফেলা হয়েছে", variant: "info" });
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
        title="কার্যক্রমের ছবি (গ্যালারি)"
        description="ফাউন্ডেশনের মাঠ পর্যায়ের কার্যক্রমের ছবি আপলোড ও পরিচালনা করুন।"
        action={
          <PrimaryButton type="button" onClick={openCreate}>
            <Plus className="h-4 w-4" />
            <span>নতুন ছবি</span>
          </PrimaryButton>
        }
      />

      <SearchInput
        value={search}
        onChange={(v) => {
          setSearch(v);
          setPage(1);
        }}
        placeholder="ছবির শিরোনাম খুঁজুন..."
      />

      {isLoading ? (
        <LoadingSkeleton rows={4} />
      ) : isError ? (
        <ErrorState description="গ্যালারি লোড করা যায়নি।" onRetry={() => void refetch()} />
      ) : paginated.length === 0 ? (
        <EmptyState
          title="কোনো ছবি পাওয়া যায়নি"
          description="নতুন ছবি আপলোড করতে উপরের বাটনে ক্লিক করুন।"
        />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {paginated.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-[#E8EAE5] bg-white shadow-[0_1px_2px_rgba(23,32,42,0.04)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="h-44 w-full object-cover bg-[#FAFAF7]"
                />
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-bold text-[#334155]">{item.title}</h3>
                      <p className="text-xs text-[#64748B]">{item.category}</p>
                    </div>
                    <StatusBadge
                      label={item.isPublished ? "Published" : "Draft"}
                      variant={item.isPublished ? "success" : "neutral"}
                    />
                  </div>
                  <div className="mt-3 flex justify-end gap-1.5 border-t border-[#E8EAE5] pt-3">
                    <button
                      type="button"
                      onClick={() => openEdit(item)}
                      aria-label="সম্পাদনা"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8EAE5] text-[#334155] hover:bg-[#FAFAF7] cursor-pointer"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(item)}
                      aria-label="মুছে ফেলুন"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#A50016]/20 text-[#A50016] hover:bg-[#A50016]/5 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <PaginationBar page={safePage} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}

      <Modal
        open={open}
        title={editing ? "ছবি সম্পাদনা" : "নতুন ছবি যুক্ত করুন"}
        onClose={() => setOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          {formError ? (
            <div className="rounded-xl border border-[#A50016]/25 bg-[#A50016]/5 px-3.5 py-2.5 text-xs font-semibold text-[#A50016]">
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
          <FormInput
            label="ক্যাটাগরি"
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
          <FormInput
            label="ক্যাপশন"
            type="text"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
          />
          <ImageUploadField label="ছবি *" value={imageUrl} onChange={setImageUrl} />
          <div className="flex flex-wrap items-center gap-6">
            <div className="w-28">
              <FormInput
                label="Order"
                type="number"
                value={displayOrder}
                onChange={(e) => setDisplayOrder(Number(e.target.value))}
              />
            </div>
            <label className="mt-5 flex min-h-[36px] items-center gap-2 text-xs font-semibold text-[#334155]">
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
        title="ছবি মুছে ফেলুন"
        description={`আপনি কি নিশ্চিতভাবে "${deleteTarget?.title ?? ""}" মুছে ফেলতে চান?`}
        confirmLabel="মুছে ফেলুন"
        loading={deleting}
        onConfirm={() => void handleConfirmDelete()}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
}
