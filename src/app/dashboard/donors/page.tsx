"use client";

import { useMemo, useState } from "react";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import {
  ConfirmationDialog,
  EmptyState,
  ErrorState,
  FormInput,
  LoadingSkeleton,
  Modal,
  PageHeader,
  PaginationBar,
  PrimaryButton,
  SearchInput,
  SecondaryButton,
  StatusBadge,
} from "@/components/dashboard/AdminUi";
import type { AdminDonor } from "@/lib/api/foundation-types";
import {
  useCreateAdminDonorMutation,
  useDeleteAdminDonorMutation,
  useGetAdminDonorsQuery,
  useUpdateAdminDonorMutation,
} from "@/store/redux/kjfrApi";
import { useAdminStore } from "@/store/use-admin-store";

const PAGE_SIZE = 10;

export default function DashboardDonorsPage() {
  const { data: donors = [], isLoading, isError, refetch } = useGetAdminDonorsQuery();
  const [createDonor, { isLoading: creating }] = useCreateAdminDonorMutation();
  const [updateDonor, { isLoading: updating }] = useUpdateAdminDonorMutation();
  const [deleteDonor, { isLoading: deleting }] = useDeleteAdminDonorMutation();
  const pushToast = useAdminStore((s) => s.pushToast);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AdminDonor | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminDonor | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const saving = creating || updating;

  const [name, setName] = useState("");
  const [tier, setTier] = useState("নিয়মিত দাতা");
  const [contributionType, setContributionType] = useState("");
  const [location, setLocation] = useState("রৌমারী, কুড়িগ্রাম");
  const [sinceYear, setSinceYear] = useState("২০২৪");
  const [displayOrder, setDisplayOrder] = useState(1);
  const [isPublished, setIsPublished] = useState(true);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return donors;
    return donors.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.tier.toLowerCase().includes(q) ||
        d.location.toLowerCase().includes(q),
    );
  }, [donors, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const openCreate = () => {
    setFormError(null);
    setEditing(null);
    setName("");
    setTier("নিয়মিত দাতা");
    setContributionType("");
    setLocation("রৌমারী, কুড়িগ্রাম");
    setSinceYear("২০২৪");
    setDisplayOrder(donors.length + 1);
    setIsPublished(true);
    setOpen(true);
  };

  const openEdit = (item: AdminDonor) => {
    setFormError(null);
    setEditing(item);
    setName(item.name);
    setTier(item.tier);
    setContributionType(item.contributionType);
    setLocation(item.location);
    setSinceYear(item.sinceYear);
    setDisplayOrder(item.displayOrder);
    setIsPublished(item.isPublished);
    setOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    try {
      const payload = {
        name: name.trim(),
        tier: tier.trim(),
        contributionType: contributionType.trim(),
        location: location.trim(),
        sinceYear: sinceYear.trim(),
        displayOrder: Math.max(0, Number(displayOrder) || 0),
        isPublished,
      };
      if (editing) {
        await updateDonor({ id: editing.id, body: payload }).unwrap();
        pushToast({ title: "দাতার তথ্য আপডেট হয়েছে", variant: "success" });
      } else {
        await createDonor(payload).unwrap();
        pushToast({ title: "নতুন দানকারী সদস্য যুক্ত হয়েছে", variant: "success" });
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
      await deleteDonor(deleteTarget.id).unwrap();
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
        title="দানকারী সদস্য"
        description="ফাউন্ডেশনের সম্মানিত দাতা ও আজীবন সদস্যদের তালিকা পরিচালনা করুন।"
        action={
          <PrimaryButton type="button" onClick={openCreate}>
            <Plus className="h-4 w-4" />
            <span>নতুন দাতা</span>
          </PrimaryButton>
        }
      />

      <SearchInput
        value={search}
        onChange={(v) => {
          setSearch(v);
          setPage(1);
        }}
        placeholder="নাম, ক্যাটাগরি বা স্থান খুঁজুন..."
      />

      {isLoading ? (
        <LoadingSkeleton rows={4} />
      ) : isError ? (
        <ErrorState description="দাতা তালিকা লোড করা যায়নি।" onRetry={() => void refetch()} />
      ) : paginated.length === 0 ? (
        <EmptyState
          title="কোনো দানকারী সদস্য পাওয়া যায়নি"
          description="নতুন দাতা যুক্ত করতে উপরের বাটনে ক্লিক করুন।"
        />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {paginated.map((d) => (
              <div
                key={d.id}
                className="rounded-2xl border border-[#E8EAE5] bg-white p-5 shadow-[0_1px_2px_rgba(23,32,42,0.04)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-bold text-[#334155]">{d.name}</h3>
                    <p className="text-xs font-semibold text-[#009B55]">{d.tier}</p>
                  </div>
                  <div className="flex shrink-0 gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEdit(d)}
                      aria-label="সম্পাদনা"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8EAE5] text-[#334155] hover:bg-[#FAFAF7] cursor-pointer"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(d)}
                      aria-label="মুছে ফেলুন"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#A50016]/20 text-[#A50016] hover:bg-[#A50016]/5 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <p className="mt-2 text-xs text-[#64748B]">
                  {d.contributionType} • {d.location} (সদস্য: {d.sinceYear})
                </p>
                <div className="mt-3">
                  <StatusBadge
                    label={d.isPublished ? "Published" : "Draft"}
                    variant={d.isPublished ? "success" : "neutral"}
                  />
                </div>
              </div>
            ))}
          </div>
          <PaginationBar page={safePage} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}

      <Modal
        open={open}
        title={editing ? "দাতা সম্পাদনা" : "নতুন দানকারী সদস্য"}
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
              label="নাম *"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <FormInput
              label="সদস্যের ধরন *"
              type="text"
              required
              value={tier}
              onChange={(e) => setTier(e.target.value)}
            />
            <FormInput
              label="অবদানের ক্ষেত্র *"
              type="text"
              required
              value={contributionType}
              onChange={(e) => setContributionType(e.target.value)}
              placeholder="কর্জে হাসানা ও শিক্ষা তহবিল"
            />
            <FormInput
              label="অবস্থান"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
            <FormInput
              label="সদস্য হওয়ার বছর"
              type="text"
              value={sinceYear}
              onChange={(e) => setSinceYear(e.target.value)}
            />
            <FormInput
              label="Order"
              type="number"
              value={displayOrder}
              onChange={(e) => setDisplayOrder(Number(e.target.value))}
            />
          </div>
          <label className="flex min-h-[36px] items-center gap-2 text-xs font-semibold text-[#334155]">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
            />
            Published
          </label>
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
        title="দাতা মুছে ফেলুন"
        description={`আপনি কি নিশ্চিতভাবে "${deleteTarget?.name ?? ""}"-কে তালিকা থেকে সরাতে চান?`}
        confirmLabel="মুছে ফেলুন"
        loading={deleting}
        onConfirm={() => void handleConfirmDelete()}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
}
