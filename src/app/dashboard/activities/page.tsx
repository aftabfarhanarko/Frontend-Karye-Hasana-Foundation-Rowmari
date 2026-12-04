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
import type { ActivityStatus, AdminActivity } from "@/lib/api/admin";
import {
  useCreateAdminActivityMutation,
  useDeleteAdminActivityMutation,
  useGetAdminActivitiesQuery,
  useUpdateAdminActivityMutation,
} from "@/store/redux/kjfrApi";
import { useAdminStore } from "@/store/use-admin-store";

export default function DashboardActivitiesPage() {
  const { data: activities = [] } = useGetAdminActivitiesQuery();
  const [createActivity, { isLoading: creating }] = useCreateAdminActivityMutation();
  const [updateActivity, { isLoading: updating }] = useUpdateAdminActivityMutation();
  const [deleteActivity] = useDeleteAdminActivityMutation();
  const pushToast = useAdminStore((s) => s.pushToast);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AdminActivity | null>(null);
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
      pushToast({
        title: "সংরক্ষণ ব্যর্থ হয়েছে",
        description: msg,
        variant: "error",
      });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("এই কার্যক্রমটি মুছে ফেলতে চান?")) return;
    try {
      await deleteActivity(id).unwrap();
      pushToast({ title: "কার্যক্রম মুছে ফেলা হয়েছে", variant: "info" });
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
        title="কার্যক্রম ম্যানেজমেন্ট"
        description="ফাউন্ডেশনের চলমান, আসন্ন ও সম্পন্ন কার্যক্রম পরিচালনা করুন।"
        action={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#078747] px-4 py-2 text-xs font-bold text-white hover:bg-[#066e3a] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>নতুন কার্যক্রম</span>
          </button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2">
        {activities.map((a) => (
          <div key={a.id} className="rounded-xl border border-[#DCE5DF] bg-white p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-extrabold text-[#202923]">{a.title}</h3>
                <p className="text-xs text-[#68746C]">{a.location || "রৌমারী, কুড়িগ্রাম"}</p>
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

            <p className="mt-2 line-clamp-2 text-xs text-[#68746C]">
              {a.shortDescription || a.description}
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              <StatusBadge label={a.status} variant="info" />
              <StatusBadge
                label={a.isPublished ? "Published" : "Draft"}
                variant={a.isPublished ? "success" : "neutral"}
              />
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={open}
        title={editing ? "কার্যক্রম সম্পাদনা" : "নতুন কার্যক্রম"}
        onClose={() => setOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          {formError ? (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
              {formError}
            </div>
          ) : null}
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

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold">অবস্থা *</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ActivityStatus)}
                className={inputClass}
              >
                <option value="ONGOING">ONGOING</option>
                <option value="UPCOMING">UPCOMING</option>
                <option value="COMPLETED">COMPLETED</option>
                <option value="ARCHIVED">ARCHIVED</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold">স্থান</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold">শুরুর তারিখ</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold">সমাপ্তির তারিখ</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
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
            <label className="mb-1 block text-xs font-bold">বিস্তারিত বিবরণ *</label>
            <textarea
              required
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={textareaClass}
            />
          </div>

          <ImageUploadField
            label="কভার ছবি"
            value={coverImageUrl}
            onChange={setCoverImageUrl}
            folder="activities"
          />

          <div className="flex items-center gap-6">
            <div className="w-32">
              <label className="mb-1 block text-xs font-bold">Order</label>
              <input
                type="number"
                value={displayOrder}
                onChange={(e) => setDisplayOrder(Number(e.target.value))}
                className={inputClass}
              />
            </div>
            <label className="mt-4 flex items-center gap-2 text-xs font-bold">
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
              />
              Published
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
