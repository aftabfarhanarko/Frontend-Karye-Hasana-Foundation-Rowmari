"use client";

import { useMemo, useState } from "react";
import { Loader2, Pencil, Plus, Trash2, User } from "lucide-react";
import {
  ActionMenu,
  ConfirmationDialog,
  DataTable,
  EmptyState,
  ErrorState,
  FilterDropdown,
  FormInput,
  FormSection,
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
  TableToolbar,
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
        breadcrumb={[{ label: "উপদেষ্টা মণ্ডলী" }]}
        title="উপদেষ্টা মণ্ডলী"
        description="ফাউন্ডেশনের সম্মানিত উপদেষ্টাদের পরিচিতি ও প্রোফাইল পরিচালনা করুন।"
        action={
          <PrimaryButton type="button" onClick={openCreate}>
            <Plus className="h-4 w-4" />
            <span>নতুন উপদেষ্টা</span>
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
            placeholder="নাম বা পদবি খুঁজুন..."
          />
        }
        filters={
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
        }
        actions={<ViewModeToggle value={viewMode} onChange={setViewMode} />}
      />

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
                  className="rounded-[12px] border border-[#E8ECE8] bg-white p-5 transition-colors hover:border-[#D7DDD7]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3.5">
                      {a.profileImageUrl ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={a.profileImageUrl}
                          alt={a.fullName}
                          className="h-14 w-14 shrink-0 rounded-[10px] border border-[#E8ECE8] object-cover object-top"
                        />
                      ) : (
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[10px] border border-[#E8ECE8] bg-[#F8F9F7] text-[#69736D]">
                          <User className="h-5 w-5" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <h3 className="truncate text-[15px] font-semibold text-[#202923]">
                          {a.fullName}
                        </h3>
                        <p className="truncate text-[12.5px] font-semibold text-[#028D47]">
                          {a.designation}
                        </p>
                      </div>
                    </div>

                    <ActionMenu
                      items={[
                        {
                          label: "সম্পাদনা",
                          icon: <Pencil className="h-3.5 w-3.5" />,
                          onClick: () => openEdit(a),
                        },
                        {
                          label: "মুছে ফেলুন",
                          icon: <Trash2 className="h-3.5 w-3.5" />,
                          tone: "danger",
                          onClick: () => setDeleteTarget(a),
                        },
                      ]}
                    />
                  </div>

                  <p className="mt-3 line-clamp-2 text-[12.5px] leading-relaxed text-[#69736D]">
                    {a.shortBiography}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E8ECE8] pt-3">
                    <div className="flex flex-wrap gap-1.5">
                      <StatusBadge
                        label={a.isPublished ? "Published" : "Draft"}
                        variant={a.isPublished ? "success" : "neutral"}
                      />
                      {a.isFeatured ? <StatusBadge label="Featured" variant="info" /> : null}
                    </div>
                    <span className="text-[11.5px] text-[#929A94]">ক্রম: {a.displayOrder}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <DataTable minWidth="min-w-[660px]">
              <thead>
                <tr className="border-b border-[#E8ECE8] bg-[#F7F8F6] text-[12px] font-semibold text-[#69736D]">
                  <th className="px-4 py-3">উপদেষ্টা</th>
                  <th className="px-4 py-3">পদবি / দায়িত্ব</th>
                  <th className="px-4 py-3">অবস্থা</th>
                  <th className="px-4 py-3 text-right">অ্যাকশন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8ECE8]">
                {paginated.map((a) => (
                  <tr key={a.id} className="transition-colors hover:bg-[#F5F7F4]">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {a.profileImageUrl ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={a.profileImageUrl}
                            alt={a.fullName}
                            className="h-9 w-9 shrink-0 rounded-lg border border-[#E8ECE8] object-cover object-top"
                          />
                        ) : (
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E8ECE8] bg-[#F8F9F7] text-[#69736D]">
                            <User className="h-4 w-4" />
                          </div>
                        )}
                        <span className="font-semibold text-[#202923]">{a.fullName}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[12.5px] font-medium text-[#028D47]">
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
                      <ActionMenu
                        items={[
                          {
                            label: "সম্পাদনা",
                            icon: <Pencil className="h-3.5 w-3.5" />,
                            onClick: () => openEdit(a),
                          },
                          {
                            label: "মুছে ফেলুন",
                            icon: <Trash2 className="h-3.5 w-3.5" />,
                            tone: "danger",
                            onClick: () => setDeleteTarget(a),
                          },
                        ]}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </DataTable>
          )}

          <PaginationBar
            page={safePage}
            totalPages={totalPages}
            totalItems={filtered.length}
            onPageChange={setPage}
          />
        </>
      )}

      <Modal
        open={open}
        title={editing ? "উপদেষ্টা সম্পাদনা" : "নতুন উপদেষ্টা"}
        onClose={() => setOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          {formError ? (
            <div className="rounded-[10px] border border-[#780107]/25 bg-[#780107]/[0.06] px-3.5 py-2.5 text-[12.5px] font-semibold text-[#780107]">
              {formError}
            </div>
          ) : null}

          <FormSection title="ব্যক্তিগত ও পরিচিতি তথ্য">
            <div className="grid gap-3.5 sm:grid-cols-2">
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
          </FormSection>

          <FormSection title="ছবি ও প্রকাশনা সেটিংস">
            <ImageUploadField
              label="প্রোফাইল ছবি"
              value={profileImageUrl}
              onChange={setProfileImageUrl}
              folder="advisors"
            />

            <div className="flex flex-wrap items-center gap-4 text-[12.5px] font-semibold text-[#202923]">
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
