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
import type { AdminBeneficiaryStory } from "@/lib/api/admin";
import {
  useCreateAdminStoryMutation,
  useDeleteAdminStoryMutation,
  useGetAdminStoriesQuery,
  useUpdateAdminStoryMutation,
} from "@/store/redux/kjfrApi";
import { useAdminStore } from "@/store/use-admin-store";

export default function DashboardBeneficiaryStoriesPage() {
  const { data: stories = [] } = useGetAdminStoriesQuery();
  const [createStory, { isLoading: creating }] = useCreateAdminStoryMutation();
  const [updateStory, { isLoading: updating }] = useUpdateAdminStoryMutation();
  const [deleteStory] = useDeleteAdminStoryMutation();
  const pushToast = useAdminStore((s) => s.pushToast);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AdminBeneficiaryStory | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const saving = creating || updating;

  const [title, setTitle] = useState("");
  const [beneficiaryName, setBeneficiaryName] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [fullDescription, setFullDescription] = useState("");
  const [coverImageUrl, setCoverImageUrl] = useState("");
  const [assistanceInfo, setAssistanceInfo] = useState("");
  const [hasConsent, setHasConsent] = useState(true);
  const [isPublished, setIsPublished] = useState(true);
  const [isFeatured, setIsFeatured] = useState(false);
  const [displayOrder, setDisplayOrder] = useState(1);

  const openCreate = () => {
    setFormError(null);
    setEditing(null);
    setTitle("");
    setBeneficiaryName("");
    setShortDescription("");
    setFullDescription("");
    setCoverImageUrl("");
    setAssistanceInfo("");
    setHasConsent(true);
    setIsPublished(true);
    setIsFeatured(false);
    setDisplayOrder(stories.length + 1);
    setOpen(true);
  };

  const openEdit = (item: AdminBeneficiaryStory) => {
    setFormError(null);
    setEditing(item);
    setTitle(item.title);
    setBeneficiaryName(item.beneficiaryName ?? "");
    setShortDescription(item.shortDescription);
    setFullDescription(item.fullDescription);
    setCoverImageUrl(item.coverImageUrl ?? "");
    setAssistanceInfo(item.assistanceInfo ?? "");
    setHasConsent(item.hasConsent);
    setIsPublished(item.isPublished);
    setIsFeatured(item.isFeatured);
    setDisplayOrder(item.displayOrder);
    setOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    try {
      const payload = {
        title: title.trim(),
        beneficiaryName: beneficiaryName.trim() || null,
        hasConsent,
        shortDescription: shortDescription.trim(),
        fullDescription: fullDescription.trim(),
        coverImageUrl: coverImageUrl.trim() || null,
        assistanceInfo: assistanceInfo.trim() || null,
        isActive: true,
        isPublished,
        isFeatured,
        displayOrder: Math.max(0, Number(displayOrder) || 0),
      };
      if (editing) {
        await updateStory({ id: editing.id, body: payload }).unwrap();
        pushToast({ title: "গল্প আপডেট হয়েছে", variant: "success" });
      } else {
        await createStory(payload).unwrap();
        pushToast({ title: "নতুন গল্প যুক্ত হয়েছে", variant: "success" });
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
    if (!confirm("এই গল্পটি মুছে ফেলতে চান?")) return;
    try {
      await deleteStory(id).unwrap();
      pushToast({ title: "গল্প মুছে ফেলা হয়েছে", variant: "info" });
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
        title="উপকারভোগীর গল্প"
        description="সম্মতিপ্রাপ্ত উপকারভোগীদের সাফল্যের গল্প প্রকাশ ও পরিচালনা করুন।"
        action={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#078747] px-4 py-2 text-xs font-bold text-white hover:bg-[#066e3a] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>নতুন গল্প</span>
          </button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2">
        {stories.map((s) => (
          <div key={s.id} className="rounded-xl border border-[#DCE5DF] bg-white p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-extrabold text-[#202923]">{s.title}</h3>
                <p className="text-xs text-[#68746C]">
                  {s.beneficiaryName || "নাম গোপন"} {s.assistanceInfo ? `• ${s.assistanceInfo}` : ""}
                </p>
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => openEdit(s)}
                  className="rounded-lg border border-[#DCE5DF] p-1.5 text-[#35453C] hover:text-[#078747] cursor-pointer"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => void handleDelete(s.id)}
                  className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <p className="mt-2 line-clamp-2 text-xs text-[#68746C]">{s.shortDescription}</p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              <StatusBadge
                label={s.isPublished ? "Published" : "Draft"}
                variant={s.isPublished ? "success" : "neutral"}
              />
              {s.isFeatured ? <StatusBadge label="Featured" variant="info" /> : null}
              <StatusBadge
                label={s.hasConsent ? "Consent Verified" : "No Consent"}
                variant={s.hasConsent ? "success" : "warning"}
              />
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={open}
        title={editing ? "গল্প সম্পাদনা" : "নতুন উপকারভোগীর গল্প"}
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
              <label className="mb-1 block text-xs font-bold">শিরোনাম *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold">উপকারভোগীর নাম</label>
              <input
                type="text"
                value={beneficiaryName}
                onChange={(e) => setBeneficiaryName(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold">সহায়তার তথ্য</label>
            <input
              type="text"
              value={assistanceInfo}
              onChange={(e) => setAssistanceInfo(e.target.value)}
              placeholder="যেমন: কর্জে হাসানা ঋণ সহায়তা"
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold">সংক্ষিপ্ত বিবরণ *</label>
            <input
              type="text"
              required
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold">বিস্তারিত গল্প *</label>
            <textarea
              required
              rows={4}
              value={fullDescription}
              onChange={(e) => setFullDescription(e.target.value)}
              className={textareaClass}
            />
          </div>

          <ImageUploadField
            label="কভার ছবি"
            value={coverImageUrl}
            onChange={setCoverImageUrl}
            folder="beneficiary-stories"
          />

          <div className="flex flex-wrap items-center gap-4 text-xs font-bold">
            <div className="w-28">
              <label className="mb-1 block">Order</label>
              <input
                type="number"
                value={displayOrder}
                onChange={(e) => setDisplayOrder(Number(e.target.value))}
                className={inputClass}
              />
            </div>
            <label className="mt-4 flex items-center gap-2">
              <input
                type="checkbox"
                checked={hasConsent}
                onChange={(e) => setHasConsent(e.target.checked)}
              />
              উপকারভোগীর সম্মতি আছে (Consent)
            </label>
            <label className="mt-4 flex items-center gap-2">
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
              />
              Published
            </label>
            <label className="mt-4 flex items-center gap-2">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
              />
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
