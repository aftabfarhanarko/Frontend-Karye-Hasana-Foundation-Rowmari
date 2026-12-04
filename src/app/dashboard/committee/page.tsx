"use client";

import { useMemo, useState } from "react";
import { Loader2, Pencil, Plus, Trash2, User } from "lucide-react";
import {
  ConfirmationDialog,
  EmptyState,
  ErrorState,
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
import type { AdminCommitteeMember } from "@/lib/api/foundation-types";
import {
  useCreateAdminCommitteeMutation,
  useDeleteAdminCommitteeMutation,
  useGetAdminCommitteeQuery,
  useUpdateAdminCommitteeMutation,
} from "@/store/redux/kjfrApi";
import { useAdminStore } from "@/store/use-admin-store";

const PAGE_SIZE = 8;

export default function DashboardCommitteePage() {
  const { data: members = [], isLoading, isError, refetch } = useGetAdminCommitteeQuery();
  const [createMember, { isLoading: creating }] = useCreateAdminCommitteeMutation();
  const [updateMember, { isLoading: updating }] = useUpdateAdminCommitteeMutation();
  const [deleteMember, { isLoading: deleting }] = useDeleteAdminCommitteeMutation();
  const pushToast = useAdminStore((s) => s.pushToast);

  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<"card" | "table">("card");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AdminCommitteeMember | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminCommitteeMember | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const saving = creating || updating;

  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState("");
  const [department, setDepartment] = useState("কার্যনির্বাহী পরিষদ");
  const [bio, setBio] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [tenure, setTenure] = useState("");
  const [displayOrder, setDisplayOrder] = useState(1);
  const [isPublished, setIsPublished] = useState(true);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return members;
    return members.filter(
      (m) =>
        m.fullName.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.department.toLowerCase().includes(q),
    );
  }, [members, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const openCreate = () => {
    setFormError(null);
    setEditing(null);
    setFullName("");
    setRole("");
    setDepartment("কার্যনির্বাহী পরিষদ");
    setBio("");
    setImageUrl("");
    setTenure("");
    setDisplayOrder(members.length + 1);
    setIsPublished(true);
    setOpen(true);
  };

  const openEdit = (item: AdminCommitteeMember) => {
    setFormError(null);
    setEditing(item);
    setFullName(item.fullName);
    setRole(item.role);
    setDepartment(item.department);
    setBio(item.bio);
    setImageUrl(item.imageUrl ?? "");
    setTenure(item.tenure ?? "");
    setDisplayOrder(item.displayOrder);
    setIsPublished(item.isPublished);
    setOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    try {
      const payload = {
        fullName: fullName.trim(),
        role: role.trim(),
        department: department.trim(),
        bio: bio.trim(),
        imageUrl: imageUrl.trim() || null,
        tenure: tenure.trim() || null,
        displayOrder: Math.max(0, Number(displayOrder) || 0),
        isPublished,
      };
      if (editing) {
        await updateMember({ id: editing.id, body: payload }).unwrap();
        pushToast({ title: "সদস্যের তথ্য আপডেট হয়েছে", variant: "success" });
      } else {
        await createMember(payload).unwrap();
        pushToast({ title: "নতুন কমিটি সদস্য যুক্ত হয়েছে", variant: "success" });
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
      await deleteMember(deleteTarget.id).unwrap();
      pushToast({ title: "সদস্য মুছে ফেলা হয়েছে", variant: "info" });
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
        title="কার্যকরী কমিটি"
        description="ফাউন্ডেশনের কার্যনির্বাহী কমিটির সদস্যদের তথ্য পরিচালনা করুন।"
        action={
          <PrimaryButton type="button" onClick={openCreate}>
            <Plus className="h-4 w-4" />
            <span>নতুন সদস্য</span>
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
        <ViewModeToggle value={viewMode} onChange={setViewMode} />
      </div>

      {isLoading ? (
        <LoadingSkeleton rows={4} />
      ) : isError ? (
        <ErrorState description="কমিটি তালিকা লোড করা যায়নি।" onRetry={() => void refetch()} />
      ) : paginated.length === 0 ? (
        <EmptyState
          title="কোনো সদস্য পাওয়া যায়নি"
          description="নতুন সদস্য যোগ করতে উপরের বাটনে ক্লিক করুন।"
        />
      ) : (
        <>
          {viewMode === "card" ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {paginated.map((m) => (
                <div
                  key={m.id}
                  className="rounded-2xl border border-[#E8EAE5] bg-white p-5 shadow-[0_1px_2px_rgba(23,32,42,0.04)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      {m.imageUrl ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={m.imageUrl}
                          alt={m.fullName}
                          className="h-12 w-12 shrink-0 rounded-xl border border-[#E8EAE5] object-cover"
                        />
                      ) : (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E8EAE5] bg-[#FAFAF7] text-[#64748B]">
                          <User className="h-5 w-5" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <h3 className="truncate text-base font-bold text-[#334155]">{m.fullName}</h3>
                        <p className="truncate text-xs font-semibold text-[#009B55]">{m.role}</p>
                      </div>
                    </div>
                    <div className="flex shrink-0 gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(m)}
                        aria-label="সম্পাদনা"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8EAE5] text-[#334155] hover:bg-[#FAFAF7] cursor-pointer"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(m)}
                        aria-label="মুছে ফেলুন"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#A50016]/20 text-[#A50016] hover:bg-[#A50016]/5 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <p className="mt-2.5 line-clamp-2 text-xs text-[#64748B]">{m.bio}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <StatusBadge label={m.department} variant="info" />
                    <StatusBadge
                      label={m.isPublished ? "Published" : "Draft"}
                      variant={m.isPublished ? "success" : "neutral"}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-[#E8EAE5] bg-white shadow-[0_1px_2px_rgba(23,32,42,0.04)]">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E8EAE5] bg-[#FAFAF7] text-xs text-[#64748B]">
                    <th className="px-4 py-3.5 font-semibold">সদস্য</th>
                    <th className="px-4 py-3.5 font-semibold">পদবি</th>
                    <th className="px-4 py-3.5 font-semibold">অবস্থা</th>
                    <th className="px-4 py-3.5 text-right font-semibold">অ্যাকশন</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8EAE5]/70">
                  {paginated.map((m) => (
                    <tr key={m.id} className="hover:bg-[#FAFAF7]/60">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {m.imageUrl ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={m.imageUrl}
                              alt={m.fullName}
                              className="h-10 w-10 shrink-0 rounded-lg border border-[#E8EAE5] object-cover"
                            />
                          ) : (
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E8EAE5] bg-[#FAFAF7] text-[#64748B]">
                              <User className="h-4 w-4" />
                            </div>
                          )}
                          <span className="font-semibold text-[#334155]">{m.fullName}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs font-medium text-[#009B55]">{m.role}</td>
                      <td className="px-4 py-3">
                        <StatusBadge
                          label={m.isPublished ? "Published" : "Draft"}
                          variant={m.isPublished ? "success" : "neutral"}
                        />
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEdit(m)}
                            aria-label="সম্পাদনা"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8EAE5] text-[#334155] hover:bg-[#FAFAF7] cursor-pointer"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(m)}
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
        title={editing ? "সদস্য সম্পাদনা" : "নতুন কমিটি সদস্য"}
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
              value={role}
              onChange={(e) => setRole(e.target.value)}
            />
            <FormInput
              label="বিভাগ"
              type="text"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            />
            <FormInput
              label="মেয়াদকাল"
              type="text"
              value={tenure}
              onChange={(e) => setTenure(e.target.value)}
              placeholder="২০২৪–২০২৬"
            />
          </div>
          <FormTextarea
            label="সংক্ষিপ্ত পরিচিতি *"
            required
            rows={3}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />
          <ImageUploadField label="ছবি" value={imageUrl} onChange={setImageUrl} />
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
        title="সদস্য মুছে ফেলুন"
        description={`আপনি কি নিশ্চিতভাবে "${deleteTarget?.fullName ?? ""}"-কে তালিকা থেকে সরাতে চান?`}
        confirmLabel="মুছে ফেলুন"
        loading={deleting}
        onConfirm={() => void handleConfirmDelete()}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
}
