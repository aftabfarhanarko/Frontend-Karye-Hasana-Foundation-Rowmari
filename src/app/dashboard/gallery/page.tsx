"use client";

import { useMemo, useState } from "react";
import { Eye, Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import {
  ConfirmationDialog,
  EmptyState,
  ErrorState,
  FilterDropdown,
  FormInput,
  FormSection,
  ImageUploadField,
  LoadingSkeleton,
  Modal,
  PageHeader,
  PaginationBar,
  PrimaryButton,
  SearchInput,
  SecondaryButton,
  StatusBadge,
  TableToolbar,
} from "@/components/dashboard/AdminUi";
import type { AdminGalleryItem } from "@/lib/api/foundation-types";
import {
  useCreateAdminGalleryMutation,
  useDeleteAdminGalleryMutation,
  useGetAdminGalleryQuery,
  useUpdateAdminGalleryMutation,
} from "@/store/redux/kjfrApi";
import { useAdminStore } from "@/store/use-admin-store";

const PAGE_SIZE = 12;

export default function DashboardGalleryPage() {
  const { data: items = [], isLoading, isError, refetch } = useGetAdminGalleryQuery();
  const [createItem, { isLoading: creating }] = useCreateAdminGalleryMutation();
  const [updateItem, { isLoading: updating }] = useUpdateAdminGalleryMutation();
  const [deleteItem, { isLoading: deleting }] = useDeleteAdminGalleryMutation();
  const pushToast = useAdminStore((s) => s.pushToast);

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [page, setPage] = useState(1);
  const [previewItem, setPreviewItem] = useState<AdminGalleryItem | null>(null);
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

  const categories = useMemo(
    () => Array.from(new Set(items.map((i) => i.category).filter(Boolean))),
    [items],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((i) => {
      if (categoryFilter !== "ALL" && i.category !== categoryFilter) return false;
      if (!q) return true;
      return i.title.toLowerCase().includes(q) || i.category.toLowerCase().includes(q);
    });
  }, [items, search, categoryFilter]);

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
        breadcrumb={[{ label: "কার্যক্রমের ছবি" }]}
        title="কার্যক্রমের ছবি (গ্যালারি)"
        description="ফাউন্ডেশনের মাঠ পর্যায়ের কার্যক্রমের ছবি আপলোড, শ্রেণিবিন্যাস ও পরিচালনা করুন।"
        action={
          <PrimaryButton type="button" onClick={openCreate}>
            <Plus className="h-4 w-4" />
            <span>নতুন ছবি আপলোড</span>
          </PrimaryButton>
        }
      />

      <TableToolbar
        search={
          <SearchInput
            value={search}
            onChange={(v) => {
              setSearch(v);
              setPage(1);
            }}
            placeholder="ছবির শিরোনাম বা ক্যাটাগরি খুঁজুন..."
          />
        }
        filters={
          <FilterDropdown
            label="ক্যাটাগরি"
            value={categoryFilter}
            onChange={(v) => {
              setCategoryFilter(v);
              setPage(1);
            }}
            options={[
              { value: "ALL", label: "সব ক্যাটাগরি" },
              ...categories.map((cat) => ({ value: cat, label: cat })),
            ]}
          />
        }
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
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {paginated.map((item) => (
              <div
                key={item.id}
                className="group overflow-hidden rounded-[12px] border border-[#E8ECE8] bg-white transition-colors hover:border-[#D7DDD7]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F8F9F7]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-end gap-1.5 bg-gradient-to-t from-[#202923]/65 via-[#202923]/25 to-transparent p-2.5 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                    <button
                      type="button"
                      onClick={() => setPreviewItem(item)}
                      aria-label="ছবি দেখুন"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-white/95 text-[#202923] hover:bg-white"
                    >
                      <Eye className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => openEdit(item)}
                      aria-label="সম্পাদনা"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-white/95 text-[#202923] hover:bg-white"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(item)}
                      aria-label="মুছে ফেলুন"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-white/95 text-[#780107] hover:bg-white"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <div className="p-3.5">
                  <p className="truncate text-[13.5px] font-semibold text-[#202923]">
                    {item.title}
                  </p>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="truncate text-[11.5px] font-medium text-[#69736D]">
                      {item.category}
                    </span>
                    <StatusBadge
                      label={item.isPublished ? "Published" : "Draft"}
                      variant={item.isPublished ? "success" : "neutral"}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <PaginationBar
            page={safePage}
            totalPages={totalPages}
            totalItems={filtered.length}
            onPageChange={setPage}
          />
        </>
      )}

      {/* Image Preview Modal */}
      <Modal
        open={Boolean(previewItem)}
        title={previewItem?.title ?? "ছবি প্রিভিউ"}
        onClose={() => setPreviewItem(null)}
      >
        {previewItem ? (
          <div className="space-y-3">
            <div className="overflow-hidden rounded-[12px] border border-[#E8ECE8] bg-[#F8F9F7]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewItem.imageUrl}
                alt={previewItem.title}
                className="max-h-[60vh] w-full object-contain"
              />
            </div>
            {previewItem.caption ? (
              <p className="text-[13px] text-[#69736D]">{previewItem.caption}</p>
            ) : null}
          </div>
        ) : null}
      </Modal>

      <Modal
        open={open}
        title={editing ? "ছবি সম্পাদনা" : "নতুন গ্যালারি ছবি"}
        onClose={() => setOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          {formError ? (
            <div className="rounded-[10px] border border-[#780107]/25 bg-[#780107]/[0.06] px-3.5 py-2.5 text-[12.5px] font-semibold text-[#780107]">
              {formError}
            </div>
          ) : null}

          <FormSection title="ছবি ও বিবরণ">
            <ImageUploadField label="ছবি *" value={imageUrl} onChange={setImageUrl} folder="activities" />
            <div className="grid gap-3.5 sm:grid-cols-2">
              <FormInput
                label="শিরোনাম *"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <FormInput
                label="ক্যাটাগরি *"
                type="text"
                required
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              />
            </div>
            <FormInput
              label="ক্যাপশন"
              type="text"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
            />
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
        title="ছবি মুছে ফেলুন"
        description={`আপনি কি নিশ্চিতভাবে "${deleteTarget?.title ?? ""}" ছবিটি মুছে ফেলতে চান?`}
        confirmLabel="মুছে ফেলুন"
        loading={deleting}
        onConfirm={() => void handleConfirmDelete()}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
}
