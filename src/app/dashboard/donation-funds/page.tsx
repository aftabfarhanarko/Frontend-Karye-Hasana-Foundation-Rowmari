"use client";

import { useMemo, useState } from "react";
import { ImageIcon, Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import {
  ConfirmationDialog,
  EmptyState,
  ErrorState,
  FilterDropdown,
  FormInput,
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
import type { AdminDonationFund } from "@/lib/api/admin";
import {
  useCreateAdminFundMutation,
  useDeleteAdminFundMutation,
  useGetAdminFundsQuery,
  useUpdateAdminFundMutation,
} from "@/store/redux/kjfrApi";
import { useAdminStore } from "@/store/use-admin-store";
import { formatBdt, normalizeDigits } from "@/lib/utils/format";

const PAGE_SIZE = 8;

export default function DashboardDonationFundsPage() {
  const { data: funds = [], isLoading, isError, refetch } = useGetAdminFundsQuery();
  const [createFund, { isLoading: creating }] = useCreateAdminFundMutation();
  const [updateFund, { isLoading: updating }] = useUpdateAdminFundMutation();
  const [deleteFund, { isLoading: deleting }] = useDeleteAdminFundMutation();
  const pushToast = useAdminStore((s) => s.pushToast);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [viewMode, setViewMode] = useState<"card" | "table">("card");
  const [page, setPage] = useState(1);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AdminDonationFund | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminDonationFund | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const saving = creating || updating;

  const [title, setTitle] = useState("");
  const [titleEn, setTitleEn] = useState("");
  const [slug, setSlug] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [descriptionBn, setDescriptionBn] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [displayOrder, setDisplayOrder] = useState(1);
  const [isActive, setIsActive] = useState(true);
  const [isPublished, setIsPublished] = useState(true);
  const [isDonationEnabled, setIsDonationEnabled] = useState(true);
  const [isFeatured, setIsFeatured] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return funds.filter((f) => {
      if (statusFilter === "PUBLISHED" && !f.isPublished) return false;
      if (statusFilter === "DRAFT" && f.isPublished) return false;
      if (statusFilter === "FEATURED" && !f.isFeatured) return false;
      if (!q) return true;
      return (
        f.title.toLowerCase().includes(q) ||
        (f.titleEn ?? "").toLowerCase().includes(q) ||
        f.slug.toLowerCase().includes(q)
      );
    });
  }, [funds, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const openCreate = () => {
    setFormError(null);
    setEditing(null);
    setTitle("");
    setTitleEn("");
    setSlug("");
    setShortDescription("");
    setDescriptionBn("");
    setImageUrl("");
    setTargetAmount("");
    setDisplayOrder(funds.length + 1);
    setIsActive(true);
    setIsPublished(true);
    setIsDonationEnabled(true);
    setIsFeatured(false);
    setOpen(true);
  };

  const openEdit = (item: AdminDonationFund) => {
    setFormError(null);
    setEditing(item);
    setTitle(item.title);
    setTitleEn(item.titleEn ?? "");
    setSlug(item.slug);
    setShortDescription(item.shortDescription ?? "");
    setDescriptionBn(item.descriptionBn);
    setImageUrl(item.imageUrl ?? "");
    setTargetAmount(item.targetAmount ? String(item.targetAmount) : "");
    setDisplayOrder(item.displayOrder);
    setIsActive(item.isActive);
    setIsPublished(item.isPublished);
    setIsDonationEnabled(item.isDonationEnabled);
    setIsFeatured(item.isFeatured);
    setOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const cleanSlug = slug
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "");

    let parsedTarget: string | null = null;
    if (targetAmount.trim()) {
      const num = Number(normalizeDigits(targetAmount).replace(/,/g, "").trim());
      if (!Number.isFinite(num) || num < 0) {
        setFormError("লক্ষ্যমাত্রা অবশ্যই একটি বৈধ ধনাত্মক সংখ্যা হতে হবে।");
        return;
      }
      parsedTarget = num.toFixed(2);
    }

    try {
      const payload = {
        title: title.trim(),
        titleEn: titleEn.trim() || null,
        ...(cleanSlug ? { slug: cleanSlug } : {}),
        shortDescription: shortDescription.trim() || null,
        descriptionBn: descriptionBn.trim(),
        imageUrl: imageUrl.trim() || null,
        targetAmount: parsedTarget,
        displayOrder: Math.max(0, Number(displayOrder) || 0),
        isActive,
        isPublished,
        isDonationEnabled,
        isFeatured,
      };
      if (editing) {
        await updateFund({ id: editing.id, body: payload }).unwrap();
        pushToast({ title: "তহবিল আপডেট হয়েছে", variant: "success" });
      } else {
        await createFund(payload).unwrap();
        pushToast({ title: "নতুন তহবিল তৈরি হয়েছে", variant: "success" });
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
      await deleteFund(deleteTarget.id).unwrap();
      pushToast({ title: "তহবিল মুছে ফেলা হয়েছে", variant: "info" });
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
        title="অনুদান তহবিলসমূহ"
        description="সকল অনুদান তহবিল ও ক্যাম্পেইন তৈরি, সম্পাদনা এবং পরিচালনা করুন।"
        action={
          <PrimaryButton type="button" onClick={openCreate}>
            <Plus className="h-4 w-4" />
            <span>নতুন তহবিল</span>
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
          placeholder="তহবিলের নাম বা slug খুঁজুন..."
        />
        <div className="flex flex-wrap items-center gap-2">
          <FilterDropdown
            label="তহবিল ফিল্টার"
            value={statusFilter}
            onChange={(v) => {
              setStatusFilter(v);
              setPage(1);
            }}
            options={[
              { value: "ALL", label: "সব তহবিল" },
              { value: "PUBLISHED", label: "Published" },
              { value: "DRAFT", label: "Draft" },
              { value: "FEATURED", label: "Featured" },
            ]}
          />
          <ViewModeToggle value={viewMode} onChange={setViewMode} />
        </div>
      </div>

      {isLoading ? (
        <LoadingSkeleton rows={4} />
      ) : isError ? (
        <ErrorState description="তহবিল তালিকা লোড করা যায়নি।" onRetry={() => void refetch()} />
      ) : paginated.length === 0 ? (
        <EmptyState
          title="কোনো তহবিল পাওয়া যায়নি"
          description="নতুন তহবিল তৈরি করতে উপরের বাটনে ক্লিক করুন।"
        />
      ) : (
        <>
          {viewMode === "card" ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {paginated.map((f) => (
                <div
                  key={f.id}
                  className="rounded-2xl border border-[#E8EAE5] bg-white p-5 shadow-[0_1px_2px_rgba(23,32,42,0.04)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      {f.imageUrl ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={f.imageUrl}
                          alt={f.title}
                          className="h-12 w-12 shrink-0 rounded-xl border border-[#E8EAE5] object-cover"
                        />
                      ) : (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E8EAE5] bg-[#FAFAF7] text-[#64748B]">
                          <ImageIcon className="h-5 w-5" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <h3 className="truncate text-base font-bold text-[#334155]">{f.title}</h3>
                        <p className="truncate text-xs text-[#64748B]">/{f.slug}</p>
                      </div>
                    </div>
                    <div className="flex shrink-0 gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(f)}
                        aria-label="সম্পাদনা"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8EAE5] text-[#334155] hover:bg-[#FAFAF7] cursor-pointer"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(f)}
                        aria-label="মুছে ফেলুন"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#A50016]/20 text-[#A50016] hover:bg-[#A50016]/5 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <p className="mt-2.5 line-clamp-2 text-xs text-[#64748B]">
                    {f.shortDescription || f.descriptionBn}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <StatusBadge
                      label={f.isPublished ? "Published" : "Draft"}
                      variant={f.isPublished ? "success" : "neutral"}
                    />
                    {f.isFeatured ? <StatusBadge label="Featured" variant="info" /> : null}
                    {f.isDonationEnabled ? (
                      <StatusBadge label="Donation On" variant="success" />
                    ) : (
                      <StatusBadge label="Donation Off" variant="warning" />
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#E8EAE5] pt-3 text-xs">
                    <span className="font-semibold text-[#009B55]">
                      সংগৃহীত: {formatBdt(Number(f.verifiedRaisedAmount ?? 0))}
                    </span>
                    <span className="text-[#64748B]">
                      লক্ষ্যমাত্রা:{" "}
                      {f.targetAmount ? formatBdt(Number(f.targetAmount)) : "নির্ধারিত নয়"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-[#E8EAE5] bg-white shadow-[0_1px_2px_rgba(23,32,42,0.04)]">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E8EAE5] bg-[#FAFAF7] text-xs text-[#64748B]">
                    <th className="px-4 py-3.5 font-semibold">তহবিল</th>
                    <th className="px-4 py-3.5 font-semibold">সংগৃহীত / লক্ষ্যমাত্রা</th>
                    <th className="px-4 py-3.5 font-semibold">অবস্থা</th>
                    <th className="px-4 py-3.5 text-right font-semibold">অ্যাকশন</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8EAE5]/70">
                  {paginated.map((f) => (
                    <tr key={f.id} className="hover:bg-[#FAFAF7]/60">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {f.imageUrl ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={f.imageUrl}
                              alt={f.title}
                              className="h-10 w-10 shrink-0 rounded-lg border border-[#E8EAE5] object-cover"
                            />
                          ) : (
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E8EAE5] bg-[#FAFAF7] text-[#64748B]">
                              <ImageIcon className="h-4 w-4" />
                            </div>
                          )}
                          <div>
                            <p className="font-semibold text-[#334155]">{f.title}</p>
                            <p className="text-xs text-[#64748B]">/{f.slug}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs">
                        <span className="font-semibold text-[#009B55]">
                          {formatBdt(Number(f.verifiedRaisedAmount ?? 0))}
                        </span>{" "}
                        / {f.targetAmount ? formatBdt(Number(f.targetAmount)) : "—"}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1.5">
                          <StatusBadge
                            label={f.isPublished ? "Published" : "Draft"}
                            variant={f.isPublished ? "success" : "neutral"}
                          />
                          {f.isFeatured ? <StatusBadge label="Featured" variant="info" /> : null}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEdit(f)}
                            aria-label="সম্পাদনা"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8EAE5] text-[#334155] hover:bg-[#FAFAF7] cursor-pointer"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(f)}
                            aria-label="মুছে ফেলুন"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#A50016]/20 text-[#A50016] hover:bg-[#A50016]/5 cursor-pointer"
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
        title={editing ? "তহবিল সম্পাদনা" : "নতুন অনুদান তহবিল"}
        onClose={() => setOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          {formError ? (
            <div className="rounded-xl border border-[#A50016]/25 bg-[#A50016]/5 px-3.5 py-2.5 text-xs font-semibold text-[#A50016]">
              {formError}
            </div>
          ) : null}

          <div className="grid gap-4 sm:grid-cols-2">
            <FormInput
              label="বাংলা নাম *"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <FormInput
              label="ইংরেজি নাম"
              type="text"
              value={titleEn}
              onChange={(e) => setTitleEn(e.target.value)}
            />
            <FormInput
              label="Slug"
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="clean-water-fund"
            />
            <FormInput
              label="লক্ষ্যমাত্রা (BDT)"
              type="text"
              value={targetAmount}
              onChange={(e) => setTargetAmount(e.target.value)}
              placeholder="500000"
            />
          </div>

          <FormInput
            label="সংক্ষিপ্ত বিবরণ"
            type="text"
            value={shortDescription}
            onChange={(e) => setShortDescription(e.target.value)}
          />

          <FormTextarea
            label="বিস্তারিত বিবরণ (বাংলা) *"
            required
            rows={4}
            value={descriptionBn}
            onChange={(e) => setDescriptionBn(e.target.value)}
          />

          <ImageUploadField
            label="কভার ছবি"
            value={imageUrl}
            onChange={setImageUrl}
            folder="donation-funds"
          />

          <div className="grid gap-3 sm:grid-cols-2">
            <FormInput
              label="Display Order"
              type="number"
              min={0}
              value={displayOrder}
              onChange={(e) => setDisplayOrder(Number(e.target.value))}
            />
          </div>

          <div className="flex flex-wrap gap-4 text-xs font-semibold text-[#334155]">
            <label className="flex min-h-[36px] items-center gap-2">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
              />
              Active
            </label>
            <label className="flex min-h-[36px] items-center gap-2">
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
              />
              Published
            </label>
            <label className="flex min-h-[36px] items-center gap-2">
              <input
                type="checkbox"
                checked={isDonationEnabled}
                onChange={(e) => setIsDonationEnabled(e.target.checked)}
              />
              Donation Enabled
            </label>
            <label className="flex min-h-[36px] items-center gap-2">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
              />
              Featured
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
        title="তহবিল মুছে ফেলুন"
        description={`আপনি কি নিশ্চিতভাবে "${deleteTarget?.title ?? ""}" তহবিলটি মুছে ফেলতে চান?`}
        confirmLabel="মুছে ফেলুন"
        loading={deleting}
        onConfirm={() => void handleConfirmDelete()}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
}
