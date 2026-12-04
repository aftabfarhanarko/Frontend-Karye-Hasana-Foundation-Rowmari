"use client";

import { useState } from "react";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import {
  ImageUploadField,
  Modal,
  PageHeader,
  StatusBadge,
  inputClass,
  textareaClass,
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

export default function DashboardDonationFundsPage() {
  const { data: funds = [] } = useGetAdminFundsQuery();
  const [createFund, { isLoading: creating }] = useCreateAdminFundMutation();
  const [updateFund, { isLoading: updating }] = useUpdateAdminFundMutation();
  const [deleteFund] = useDeleteAdminFundMutation();
  const pushToast = useAdminStore((s) => s.pushToast);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AdminDonationFund | null>(null);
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
      pushToast({
        title: "সংরক্ষণ ব্যর্থ হয়েছে",
        description: msg,
        variant: "error",
      });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("আপনি কি নিশ্চিতভাবে এই তহবিলটি মুছে ফেলতে চান?")) return;
    try {
      await deleteFund(id).unwrap();
      pushToast({ title: "তহবিল মুছে ফেলা হয়েছে", variant: "info" });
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
    <div>
      <PageHeader
        title="অনুদান তহবিলসমূহ"
        description="সকল অনুদান তহবিল ও ক্যাম্পেইন তৈরি, সম্পাদনা এবং পরিচালনা করুন।"
        action={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#078747] px-4 py-2 text-xs font-bold text-white hover:bg-[#066e3a] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>নতুন তহবিল</span>
          </button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2">
        {funds.map((f) => (
          <div key={f.id} className="rounded-xl border border-[#DCE5DF] bg-white p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-extrabold text-[#202923]">{f.title}</h3>
                <p className="text-xs text-[#68746C]">/{f.slug}</p>
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => openEdit(f)}
                  className="rounded-lg border border-[#DCE5DF] p-1.5 text-[#35453C] hover:text-[#078747] cursor-pointer"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => void handleDelete(f.id)}
                  className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <p className="mt-2 line-clamp-2 text-xs text-[#68746C]">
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

            <div className="mt-3 flex items-center justify-between border-t border-[#DCE5DF] pt-3 text-xs">
              <span>সংগৃহীত: {formatBdt(Number(f.verifiedRaisedAmount ?? 0))}</span>
              <span>
                লক্ষ্যমাত্রা: {f.targetAmount ? formatBdt(Number(f.targetAmount)) : "নির্ধারিত নয়"}
              </span>
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={open}
        title={editing ? "তহবিল সম্পাদনা" : "নতুন অনুদান তহবিল"}
        onClose={() => setOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          {formError ? (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
              {formError}
            </div>
          ) : null}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold">বাংলা নাম *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold">ইংরেজি নাম</label>
              <input
                type="text"
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold">Slug</label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="clean-water-fund"
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold">লক্ষ্যমাত্রা (BDT)</label>
              <input
                type="number"
                value={targetAmount}
                onChange={(e) => setTargetAmount(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold">সংক্ষিপ্ত বিবরণ</label>
            <input
              type="text"
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold">বিস্তারিত বিবরণ (বাংলা) *</label>
            <textarea
              required
              rows={4}
              value={descriptionBn}
              onChange={(e) => setDescriptionBn(e.target.value)}
              className={textareaClass}
            />
          </div>

          <ImageUploadField
            label="কভার ছবি"
            value={imageUrl}
            onChange={setImageUrl}
            folder="donation-funds"
          />

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold">Display Order</label>
              <input
                type="number"
                min={0}
                value={displayOrder}
                onChange={(e) => setDisplayOrder(Number(e.target.value))}
                className={inputClass}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-xs font-bold">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
              Active
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)} />
              Published
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={isDonationEnabled}
                onChange={(e) => setIsDonationEnabled(e.target.checked)}
              />
              Donation Enabled
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={isFeatured} onChange={(e) => setIsFeatured(e.target.checked)} />
              Featured
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg border border-[#DCE5DF] px-4 py-2 text-xs font-bold cursor-pointer"
            >
              বাতিল
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#078747] px-4 py-2 text-xs font-bold text-white hover:bg-[#066e3a] cursor-pointer"
            >
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
              <span>সংরক্ষণ করুন</span>
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
