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
import type { AdminAdvisor } from "@/lib/api/admin";
import {
  useCreateAdminAdvisorMutation,
  useDeleteAdminAdvisorMutation,
  useGetAdminAdvisorsQuery,
  useUpdateAdminAdvisorMutation,
} from "@/store/redux/kjfrApi";
import { useAdminStore } from "@/store/use-admin-store";

export default function DashboardAdvisorsPage() {
  const { data: advisors = [] } = useGetAdminAdvisorsQuery();
  const [createAdvisor, { isLoading: creating }] = useCreateAdminAdvisorMutation();
  const [updateAdvisor, { isLoading: updating }] = useUpdateAdminAdvisorMutation();
  const [deleteAdvisor] = useDeleteAdminAdvisorMutation();
  const pushToast = useAdminStore((s) => s.pushToast);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AdminAdvisor | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const saving = creating || updating;

  const [fullName, setFullName] = useState("");
  const [designation, setDesignation] = useState("");
  const [profileImageUrl, setProfileImageUrl] = useState("");
  const [shortBiography, setShortBiography] = useState("");
  const [detailedBiography, setDetailedBiography] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [displayOrder, setDisplayOrder] = useState(1);
  const [isActive, setIsActive] = useState(true);
  const [isPublished, setIsPublished] = useState(true);
  const [isFeatured, setIsFeatured] = useState(false);

  const openCreate = () => {
    setFormError(null);
    setEditing(null);
    setFullName("");
    setDesignation("");
    setProfileImageUrl("");
    setShortBiography("");
    setDetailedBiography("");
    setContactEmail("");
    setContactPhone("");
    setDisplayOrder(advisors.length + 1);
    setIsActive(true);
    setIsPublished(true);
    setIsFeatured(false);
    setOpen(true);
  };

  const openEdit = (item: AdminAdvisor) => {
    setFormError(null);
    setEditing(item);
    setFullName(item.fullName);
    setDesignation(item.designation);
    setProfileImageUrl(item.profileImageUrl ?? "");
    setShortBiography(item.shortBiography);
    setDetailedBiography(item.detailedBiography ?? "");
    setContactEmail(item.contactEmail ?? "");
    setContactPhone(item.contactPhone ?? "");
    setDisplayOrder(item.displayOrder);
    setIsActive(item.isActive);
    setIsPublished(item.isPublished);
    setIsFeatured(item.isFeatured);
    setOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    try {
      const payload = {
        fullName: fullName.trim(),
        designation: designation.trim(),
        profileImageUrl: profileImageUrl.trim() || null,
        shortBiography: shortBiography.trim(),
        detailedBiography: detailedBiography.trim() || null,
        contactEmail: contactEmail.trim() || null,
        contactPhone: contactPhone.trim() || null,
        displayOrder: Math.max(0, Number(displayOrder) || 0),
        isActive,
        isPublished,
        isFeatured,
      };
      if (editing) {
        await updateAdvisor({ id: editing.id, body: payload }).unwrap();
        pushToast({ title: "উপদেষ্টার তথ্য আপডেট হয়েছে", variant: "success" });
      } else {
        await createAdvisor(payload).unwrap();
        pushToast({ title: "নতুন উপদেষ্টা যুক্ত হয়েছে", variant: "success" });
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
    if (!confirm("এই উপদেষ্টাকে তালিকা থেকে সরাতে চান?")) return;
    try {
      await deleteAdvisor(id).unwrap();
      pushToast({ title: "উপদেষ্টা মুছে ফেলা হয়েছে", variant: "info" });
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
        title="উপদেষ্টা মণ্ডলী"
        description="ফাউন্ডেশনের সম্মানিত উপদেষ্টাদের তথ্য যোগ ও সম্পাদনা করুন।"
        action={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#078747] px-4 py-2 text-xs font-bold text-white hover:bg-[#066e3a] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>নতুন উপদেষ্টা</span>
          </button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2">
        {advisors.map((a) => (
          <div key={a.id} className="rounded-xl border border-[#DCE5DF] bg-white p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-extrabold text-[#202923]">{a.fullName}</h3>
                <p className="text-xs font-semibold text-[#078747]">{a.designation}</p>
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => openEdit(a)}
                  className="rounded-lg border border-[#DCE5DF] p-1.5 text-[#35453C] hover:text-[#078747] cursor-pointer"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => void handleDelete(a.id)}
                  className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <p className="mt-2 line-clamp-2 text-xs text-[#68746C]">{a.shortBiography}</p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              <StatusBadge
                label={a.isPublished ? "Published" : "Draft"}
                variant={a.isPublished ? "success" : "neutral"}
              />
              {a.isFeatured ? <StatusBadge label="Featured" variant="info" /> : null}
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={open}
        title={editing ? "উপদেষ্টা সম্পাদনা" : "নতুন উপদেষ্টা"}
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
              <label className="mb-1 block text-xs font-bold">পূর্ণ নাম *</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold">পদবি *</label>
              <input
                type="text"
                required
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold">ইমেইল</label>
              <input
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold">ফোন</label>
              <input
                type="text"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold">সংক্ষিপ্ত পরিচিতি *</label>
            <textarea
              required
              rows={2}
              value={shortBiography}
              onChange={(e) => setShortBiography(e.target.value)}
              className={textareaClass}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold">বিস্তারিত পরিচিতি</label>
            <textarea
              rows={3}
              value={detailedBiography}
              onChange={(e) => setDetailedBiography(e.target.value)}
              className={textareaClass}
            />
          </div>

          <ImageUploadField
            label="প্রোফাইল ছবি"
            value={profileImageUrl}
            onChange={setProfileImageUrl}
            folder="advisors"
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
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
              />
              Active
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
