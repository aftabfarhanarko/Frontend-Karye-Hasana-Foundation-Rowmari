"use client";

import { useMemo, useState } from "react";
import { Loader2, Pencil, Plus, Trash2, User } from "lucide-react";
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
import type { AdminAdvisor } from "@/lib/api/admin";
import {
  useCreateAdminAdvisorMutation,
  useDeleteAdminAdvisorMutation,
  useGetAdminAdvisorsQuery,
  useUpdateAdminAdvisorMutation,
} from "@/store/redux/kjfrApi";
import { useAdminStore } from "@/store/use-admin-store";

const PAGE_SIZE = 8;

export default function DashboardAdvisorsPage() {
  const { data: advisors = [], isLoading, isError, refetch } = useGetAdminAdvisorsQuery();
  const [createAdvisor, { isLoading: creating }] = useCreateAdminAdvisorMutation();
  const [updateAdvisor, { isLoading: updating }] = useUpdateAdminAdvisorMutation();
  const [deleteAdvisor, { isLoading: deleting }] = useDeleteAdminAdvisorMutation();
  const pushToast = useAdminStore((s) => s.pushToast);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [viewMode, setViewMode] = useState<"card" | "table">("card");
  const [page, setPage] = useState(1);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AdminAdvisor | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminAdvisor | null>(null);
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

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return advisors.filter((a) => {
      if (statusFilter === "PUBLISHED" && !a.isPublished) return false;
      if (statusFilter === "DRAFT" && a.isPublished) return false;
      if (statusFilter === "FEATURED" && !a.isFeatured) return false;
      if (!q) return true;
      return (
        a.fullName.toLowerCase().includes(q) ||
        a.designation.toLowerCase().includes(q)
      );
    });
  }, [advisors, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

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
      pushToast({ title: "সংরক্ষণ ব্যর্থ হয়েছে", description: msg, variant: "error" });
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteAdvisor(deleteTarget.id).unwrap();
      pushToast({ title: "উপদেষ্টা মুছে ফেলা হয়েছে", variant: "info" });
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
        title="উপদেষ্টা মণ্ডলী"
        description="ফাউন্ডেশনের সম্মানিত উপদেষ্টাদের তথ্য যোগ ও সম্পাদনা করুন।"
        action={
          <PrimaryButton type="button" onClick={openCreate}>
            <Plus className="h-4 w-4" />
            <span>নতুন উপদেষ্টা</span>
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
          placeholder="নাম বা পদবি খুঁজুন..."
        />
        <div className="flex flex-wrap items-center gap-2">
          <FilterDropdown
            label="উপদেষ্টা ফিল্টার"
            value={statusFilter}
            onChange={(v) => {
              setStatusFilter(v);
              setPage(1);
            }}
            options={[
              { value: "ALL", label: "সব উপদেষ্টা" },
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
        <ErrorState
          description="উপদেষ্টা তালিকা লোড করা যায়নি।"
          onRetry={() => void refetch()}
        />
      ) : paginated.length === 0 ? (
        <EmptyState
          title="কোনো উপদেষ্টা পাওয়া যায়নি"
          description="নতুন উপদেষ্টা যুক্ত করতে উপরের বাটনে ক্লিক করুন।"
        />
      ) : (
        <>
          {viewMode === "card" ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {paginated.map((a) => (
                <div
                  key={a.id}
                  className="rounded-2xl border border-[#E8EAE5] bg-white p-5 shadow-[0_1px_2px_rgba(23,32,42,0.04)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      {a.profileImageUrl ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={a.profileImageUrl}
                          alt={a.fullName}
                          className="h-12 w-12 shrink-0 rounded-xl border border-[#E8EAE5] object-cover"
                        />
                      ) : (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E8EAE5] bg-[#FAFAF7] text-[#64748B]">
                          <User className="h-5 w-5" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <h3 className="truncate text-base font-bold text-[#334155]">
                          {a.fullName}
                        </h3>
                        <p className="truncate text-xs font-semibold text-[#009B55]">
                          {a.designation}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(a)}
                        aria-label="সম্পাদনা"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8EAE5] text-[#334155] hover:bg-[#FAFAF7] cursor-pointer"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(a)}
                        aria-label="মুছে ফেলুন"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#A50016]/20 text-[#A50016] hover:bg-[#A50016]/5 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <p className="mt-3 line-clamp-2 text-xs text-[#64748B]">{a.shortBiography}</p>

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
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-[#E8EAE5] bg-white shadow-[0_1px_2px_rgba(23,32,42,0.04)]">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E8EAE5] bg-[#FAFAF7] text-xs text-[#64748B]">
                    <th className="px-4 py-3.5 font-semibold">উপদেষ্টা</th>
                    <th className="px-4 py-3.5 font-semibold">পদবি</th>
                    <th className="px-4 py-3.5 font-semibold">অবস্থা</th>
                    <th className="px-4 py-3.5 text-right font-semibold">অ্যাকশন</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8EAE5]/70">
                  {paginated.map((a) => (
                    <tr key={a.id} className="hover:bg-[#FAFAF7]/60">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {a.profileImageUrl ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={a.profileImageUrl}
                              alt={a.fullName}
                              className="h-10 w-10 shrink-0 rounded-lg border border-[#E8EAE5] object-cover"
                            />
                          ) : (
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E8EAE5] bg-[#FAFAF7] text-[#64748B]">
                              <User className="h-4 w-4" />
                            </div>
                          )}
                          <span className="font-semibold text-[#334155]">{a.fullName}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs font-medium text-[#009B55]">
                        {a.designation}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1.5">
                          <StatusBadge
                            label={a.isPublished ? "Published" : "Draft"}
                            variant={a.isPublished ? "success" : "neutral"}
                          />
                          {a.isFeatured ? <StatusBadge label="Featured" variant="info" /> : null}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEdit(a)}
                            aria-label="সম্পাদনা"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8EAE5] text-[#334155] hover:bg-[#FAFAF7] cursor-pointer"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(a)}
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
        title={editing ? "উপদেষ্টা সম্পাদনা" : "নতুন উপদেষ্টা"}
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
              label="পূর্ণ নাম *"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
            <FormInput
              label="পদবি *"
              type="text"
              required
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
            />
            <FormInput
              label="ইমেইল"
              type="email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
            />
            <FormInput
              label="ফোন"
              type="text"
              value={contactPhone}
              onChange={(e) => setContactPhone(e.target.value)}
            />
          </div>

          <FormTextarea
            label="সংক্ষিপ্ত পরিচিতি *"
            required
            rows={2}
            value={shortBiography}
            onChange={(e) => setShortBiography(e.target.value)}
          />

          <FormTextarea
            label="বিস্তারিত পরিচিতি"
            rows={3}
            value={detailedBiography}
            onChange={(e) => setDetailedBiography(e.target.value)}
          />

          <ImageUploadField
            label="প্রোফাইল ছবি"
            value={profileImageUrl}
            onChange={setProfileImageUrl}
            folder="advisors"
          />

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#334155]">
            <div className="w-28">
              <FormInput
                label="Order"
                type="number"
                value={displayOrder}
                onChange={(e) => setDisplayOrder(Number(e.target.value))}
              />
            </div>
            <label className="mt-5 flex min-h-[36px] items-center gap-2">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
              />
              Active
            </label>
            <label className="mt-5 flex min-h-[36px] items-center gap-2">
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
              />
              Published
            </label>
            <label className="mt-5 flex min-h-[36px] items-center gap-2">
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
        title="উপদেষ্টা মুছে ফেলুন"
        description={`আপনি কি নিশ্চিতভাবে "${deleteTarget?.fullName ?? ""}"-কে তালিকা থেকে সরাতে চান?`}
        confirmLabel="মুছে ফেলুন"
        loading={deleting}
        onConfirm={() => void handleConfirmDelete()}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
}
