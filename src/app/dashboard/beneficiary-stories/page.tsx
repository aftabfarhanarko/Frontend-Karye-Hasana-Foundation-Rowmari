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
import type { AdminBeneficiaryStory } from "@/lib/api/admin";
import {
  useCreateAdminStoryMutation,
  useDeleteAdminStoryMutation,
  useGetAdminStoriesQuery,
  useUpdateAdminStoryMutation,
} from "@/store/redux/kjfrApi";
import { useAdminStore } from "@/store/use-admin-store";

const PAGE_SIZE = 8;

export default function DashboardBeneficiaryStoriesPage() {
  const { data: stories = [], isLoading, isError, refetch } = useGetAdminStoriesQuery();
  const [createStory, { isLoading: creating }] = useCreateAdminStoryMutation();
  const [updateStory, { isLoading: updating }] = useUpdateAdminStoryMutation();
  const [deleteStory, { isLoading: deleting }] = useDeleteAdminStoryMutation();
  const pushToast = useAdminStore((s) => s.pushToast);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [viewMode, setViewMode] = useState<"card" | "table">("card");
  const [page, setPage] = useState(1);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AdminBeneficiaryStory | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminBeneficiaryStory | null>(null);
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

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return stories.filter((s) => {
      if (statusFilter === "PUBLISHED" && !s.isPublished) return false;
      if (statusFilter === "DRAFT" && s.isPublished) return false;
      if (statusFilter === "FEATURED" && !s.isFeatured) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        (s.beneficiaryName ?? "").toLowerCase().includes(q)
      );
    });
  }, [stories, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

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
      pushToast({ title: "সংরক্ষণ ব্যর্থ হয়েছে", description: msg, variant: "error" });
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteStory(deleteTarget.id).unwrap();
      pushToast({ title: "গল্প মুছে ফেলা হয়েছে", variant: "info" });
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
        title="উপকারভোগীর গল্প"
        description="সম্মতিপ্রাপ্ত উপকারভোগীদের সাফল্যের গল্প প্রকাশ ও পরিচালনা করুন।"
        action={
          <PrimaryButton type="button" onClick={openCreate}>
            <Plus className="h-4 w-4" />
            <span>নতুন গল্প</span>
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
          placeholder="গল্পের শিরোনাম বা নাম খুঁজুন..."
        />
        <div className="flex flex-wrap items-center gap-2">
          <FilterDropdown
            label="গল্প ফিল্টার"
            value={statusFilter}
            onChange={(v) => {
              setStatusFilter(v);
              setPage(1);
            }}
            options={[
              { value: "ALL", label: "সব গল্প" },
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
          description="উপকারভোগীর গল্প লোড করা যায়নি।"
          onRetry={() => void refetch()}
        />
      ) : paginated.length === 0 ? (
        <EmptyState
          title="কোনো গল্প পাওয়া যায়নি"
          description="নতুন গল্প যুক্ত করতে উপরের বাটনে ক্লিক করুন।"
        />
      ) : (
        <>
          {viewMode === "card" ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {paginated.map((s) => (
                <div
                  key={s.id}
                  className="rounded-2xl border border-[#E8EAED] bg-white p-5 shadow-[0_1px_2px_rgba(23,32,42,0.04)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      {s.coverImageUrl ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={s.coverImageUrl}
                          alt={s.title}
                          className="h-12 w-12 shrink-0 rounded-xl border border-[#E8EAED] object-cover"
                        />
                      ) : (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E8EAED] bg-[#F7F8FA] text-[#687385]">
                          <ImageIcon className="h-5 w-5" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <h3 className="truncate text-base font-bold text-[#17202A]">{s.title}</h3>
                        <p className="truncate text-xs text-[#687385]">
                          {s.beneficiaryName || "নাম গোপন"}{" "}
                          {s.assistanceInfo ? `• ${s.assistanceInfo}` : ""}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(s)}
                        aria-label="সম্পাদনা"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8EAED] text-[#17202A] hover:bg-[#F7F8FA] cursor-pointer"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(s)}
                        aria-label="মুছে ফেলুন"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#B42332]/20 text-[#B42332] hover:bg-[#B42332]/5 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <p className="mt-2.5 line-clamp-2 text-xs text-[#687385]">
                    {s.shortDescription}
                  </p>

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
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-[#E8EAED] bg-white shadow-[0_1px_2px_rgba(23,32,42,0.04)]">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E8EAED] bg-[#F7F8FA] text-xs text-[#687385]">
                    <th className="px-4 py-3.5 font-semibold">গল্প</th>
                    <th className="px-4 py-3.5 font-semibold">উপকারভোগী</th>
                    <th className="px-4 py-3.5 font-semibold">অবস্থা</th>
                    <th className="px-4 py-3.5 text-right font-semibold">অ্যাকশন</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8EAED]/70">
                  {paginated.map((s) => (
                    <tr key={s.id} className="hover:bg-[#F7F8FA]/60">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {s.coverImageUrl ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={s.coverImageUrl}
                              alt={s.title}
                              className="h-10 w-10 shrink-0 rounded-lg border border-[#E8EAED] object-cover"
                            />
                          ) : (
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E8EAED] bg-[#F7F8FA] text-[#687385]">
                              <ImageIcon className="h-4 w-4" />
                            </div>
                          )}
                          <span className="font-semibold text-[#17202A]">{s.title}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs text-[#687385]">
                        {s.beneficiaryName || "নাম গোপন"}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1.5">
                          <StatusBadge
                            label={s.isPublished ? "Published" : "Draft"}
                            variant={s.isPublished ? "success" : "neutral"}
                          />
                          <StatusBadge
                            label={s.hasConsent ? "Consent" : "No Consent"}
                            variant={s.hasConsent ? "success" : "warning"}
                          />
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEdit(s)}
                            aria-label="সম্পাদনা"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8EAED] text-[#17202A] hover:bg-[#F7F8FA] cursor-pointer"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(s)}
                            aria-label="মুছে ফেলুন"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#B42332]/20 text-[#B42332] hover:bg-[#B42332]/5 cursor-pointer"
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
        title={editing ? "গল্প সম্পাদনা" : "নতুন উপকারভোগীর গল্প"}
        onClose={() => setOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          {formError ? (
            <div className="rounded-xl border border-[#B42332]/25 bg-[#B42332]/5 px-3.5 py-2.5 text-xs font-semibold text-[#B42332]">
              {formError}
            </div>
          ) : null}

          <div className="grid gap-4 sm:grid-cols-2">
            <FormInput
              label="শিরোনাম *"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <FormInput
              label="উপকারভোগীর নাম"
              type="text"
              value={beneficiaryName}
              onChange={(e) => setBeneficiaryName(e.target.value)}
            />
          </div>

          <FormInput
            label="সহায়তার তথ্য"
            type="text"
            value={assistanceInfo}
            onChange={(e) => setAssistanceInfo(e.target.value)}
            placeholder="যেমন: কর্জে হাসানা ঋণ সহায়তা"
          />

          <FormInput
            label="সংক্ষিপ্ত বিবরণ *"
            type="text"
            required
            value={shortDescription}
            onChange={(e) => setShortDescription(e.target.value)}
          />

          <FormTextarea
            label="বিস্তারিত গল্প *"
            required
            rows={4}
            value={fullDescription}
            onChange={(e) => setFullDescription(e.target.value)}
          />

          <ImageUploadField
            label="কভার ছবি"
            value={coverImageUrl}
            onChange={setCoverImageUrl}
            folder="beneficiary-stories"
          />

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#17202A]">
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
                checked={hasConsent}
                onChange={(e) => setHasConsent(e.target.checked)}
              />
              উপকারভোগীর সম্মতি আছে (Consent)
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
        title="গল্প মুছে ফেলুন"
        description={`আপনি কি নিশ্চিতভাবে "${deleteTarget?.title ?? ""}" মুছে ফেলতে চান?`}
        confirmLabel="মুছে ফেলুন"
        loading={deleting}
        onConfirm={() => void handleConfirmDelete()}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
}
