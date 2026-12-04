"use client";

import { useMemo, useState } from "react";
import { Eye, Loader2, Pencil, Plus, Trash2, UserCheck, Users } from "lucide-react";
import {
  ActionMenu,
  ConfirmationDialog,
  DataTable,
  DetailsDrawer,
  EmptyState,
  ErrorState,
  FilterDropdown,
  FormInput,
  FormSection,
  LoadingSkeleton,
  Modal,
  PageHeader,
  PaginationBar,
  PrimaryButton,
  SearchInput,
  SecondaryButton,
  StatCard,
  StatusBadge,
  TableToolbar,
  ViewModeToggle,
} from "@/components/dashboard/AdminUi";
import type { AdminDonor } from "@/lib/api/foundation-types";
import {
  useCreateAdminDonorMutation,
  useDeleteAdminDonorMutation,
  useGetAdminDonorsQuery,
  useUpdateAdminDonorMutation,
} from "@/store/redux/kjfrApi";
import { useAdminStore } from "@/store/use-admin-store";
import { toBengaliDigits } from "@/lib/utils/format";

const PAGE_SIZE = 10;

export default function DashboardDonorsPage() {
  const { data: donors = [], isLoading, isError, refetch } = useGetAdminDonorsQuery();
  const [createDonor, { isLoading: creating }] = useCreateAdminDonorMutation();
  const [updateDonor, { isLoading: updating }] = useUpdateAdminDonorMutation();
  const [deleteDonor, { isLoading: deleting }] = useDeleteAdminDonorMutation();
  const pushToast = useAdminStore((s) => s.pushToast);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [viewMode, setViewMode] = useState<"card" | "table">("table");
  const [page, setPage] = useState(1);

  const [selectedDonor, setSelectedDonor] = useState<AdminDonor | null>(null);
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
    return donors.filter((d) => {
      if (statusFilter === "PUBLISHED" && !d.isPublished) return false;
      if (statusFilter === "DRAFT" && d.isPublished) return false;
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        d.tier.toLowerCase().includes(q) ||
        d.contributionType.toLowerCase().includes(q) ||
        d.location.toLowerCase().includes(q)
      );
    });
  }, [donors, search, statusFilter]);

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
        breadcrumb={[{ label: "দানকারী সদস্য" }]}
        title="দানকারী সদস্য"
        description="ফাউন্ডেশনের সম্মানিত নিয়মিত ও আজীবন দাতা সদস্যদের তালিকা পরিচালনা করুন।"
        action={
          <PrimaryButton type="button" onClick={openCreate}>
            <Plus className="h-4 w-4" />
            <span>নতুন দাতা</span>
          </PrimaryButton>
        }
      />

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <StatCard
          label="মোট দাতা সদস্য"
          value={toBengaliDigits(donors.length)}
          icon={<Users className="h-4.5 w-4.5" />}
          tone="neutral"
        />
        <StatCard
          label="প্রকাশিত সদস্য"
          value={toBengaliDigits(donors.filter((d) => d.isPublished).length)}
          icon={<UserCheck className="h-4.5 w-4.5" />}
          tone="green"
        />
      </div>

      <TableToolbar
        search={
          <SearchInput
            value={search}
            onChange={(v) => {
              setSearch(v);
              setPage(1);
            }}
            placeholder="নাম, সদস্যের ধরন বা স্থান খুঁজুন..."
          />
        }
        filters={
          <FilterDropdown
            label="প্রকাশনা অবস্থা"
            value={statusFilter}
            onChange={(v) => {
              setStatusFilter(v);
              setPage(1);
            }}
            options={[
              { value: "ALL", label: "সব সদস্য" },
              { value: "PUBLISHED", label: "Published" },
              { value: "DRAFT", label: "Draft" },
            ]}
          />
        }
        actions={<ViewModeToggle value={viewMode} onChange={setViewMode} />}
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
          {viewMode === "card" ? (
            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {paginated.map((d) => (
                <div
                  key={d.id}
                  className="rounded-[12px] border border-[#E8ECE8] bg-white p-4 sm:p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="truncate text-[15px] font-semibold text-[#202923]">
                        {d.name}
                      </h3>
                      <p className="mt-0.5 text-[12px] font-semibold text-[#028D47]">{d.tier}</p>
                    </div>
                    <ActionMenu
                      items={[
                        {
                          label: "প্রোফাইল দেখুন",
                          icon: <Eye className="h-3.5 w-3.5" />,
                          onClick: () => setSelectedDonor(d),
                        },
                        {
                          label: "সম্পাদনা",
                          icon: <Pencil className="h-3.5 w-3.5" />,
                          onClick: () => openEdit(d),
                        },
                        {
                          label: "মুছে ফেলুন",
                          icon: <Trash2 className="h-3.5 w-3.5" />,
                          tone: "danger",
                          onClick: () => setDeleteTarget(d),
                        },
                      ]}
                    />
                  </div>
                  <p className="mt-2.5 text-[12.5px] text-[#69736D]">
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
          ) : (
            <DataTable minWidth="min-w-[680px]">
              <thead>
                <tr className="border-b border-[#E8ECE8] bg-[#F7F8F6] text-[12px] font-semibold text-[#69736D]">
                  <th className="px-4 py-3">দাতার নাম</th>
                  <th className="px-4 py-3">সদস্যের ধরন</th>
                  <th className="px-4 py-3">অবদানের ক্ষেত্র</th>
                  <th className="px-4 py-3">স্থান ও সময়কাল</th>
                  <th className="px-4 py-3">অবস্থা</th>
                  <th className="px-4 py-3 text-right">অ্যাকশন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8ECE8]">
                {paginated.map((d) => (
                  <tr key={d.id} className="transition-colors hover:bg-[#F5F7F4]">
                    <td className="px-4 py-3 font-semibold text-[#202923]">{d.name}</td>
                    <td className="px-4 py-3 text-[12.5px] font-medium text-[#028D47]">{d.tier}</td>
                    <td className="px-4 py-3 text-[12.5px] text-[#69736D]">
                      {d.contributionType}
                    </td>
                    <td className="px-4 py-3 text-[12px] text-[#69736D]">
                      {d.location} • {d.sinceYear}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge
                        label={d.isPublished ? "Published" : "Draft"}
                        variant={d.isPublished ? "success" : "neutral"}
                      />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <ActionMenu
                        items={[
                          {
                            label: "প্রোফাইল দেখুন",
                            icon: <Eye className="h-3.5 w-3.5" />,
                            onClick: () => setSelectedDonor(d),
                          },
                          {
                            label: "সম্পাদনা",
                            icon: <Pencil className="h-3.5 w-3.5" />,
                            onClick: () => openEdit(d),
                          },
                          {
                            label: "মুছে ফেলুন",
                            icon: <Trash2 className="h-3.5 w-3.5" />,
                            tone: "danger",
                            onClick: () => setDeleteTarget(d),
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

      {/* Donor Profile Drawer */}
      <DetailsDrawer
        open={Boolean(selectedDonor)}
        title="দাতা সদস্য পরিচিতি"
        subtitle={selectedDonor?.tier}
        onClose={() => setSelectedDonor(null)}
      >
        {selectedDonor ? (
          <div className="space-y-4 text-[13px]">
            <div className="grid gap-3 rounded-[12px] border border-[#E8ECE8] bg-[#F8F9F7] p-4 sm:grid-cols-2">
              <div>
                <p className="text-[11.5px] text-[#69736D]">নাম</p>
                <p className="mt-0.5 font-semibold text-[#202923]">{selectedDonor.name}</p>
              </div>
              <div>
                <p className="text-[11.5px] text-[#69736D]">সদস্য শ্রেণি</p>
                <p className="mt-0.5 font-semibold text-[#028D47]">{selectedDonor.tier}</p>
              </div>
              <div>
                <p className="text-[11.5px] text-[#69736D]">অবদানের ক্ষেত্র</p>
                <p className="mt-0.5 text-[#202923]">{selectedDonor.contributionType}</p>
              </div>
              <div>
                <p className="text-[11.5px] text-[#69736D]">অবস্থান ও বছর</p>
                <p className="mt-0.5 text-[#202923]">
                  {selectedDonor.location} ({selectedDonor.sinceYear})
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <SecondaryButton
                type="button"
                onClick={() => {
                  const target = selectedDonor;
                  setSelectedDonor(null);
                  openEdit(target);
                }}
              >
                <Pencil className="h-3.5 w-3.5" />
                <span>তথ্য সম্পাদনা</span>
              </SecondaryButton>
            </div>
          </div>
        ) : null}
      </DetailsDrawer>

      <Modal
        open={open}
        title={editing ? "দাতা সম্পাদনা" : "নতুন দানকারী সদস্য"}
        onClose={() => setOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          {formError ? (
            <div className="rounded-[10px] border border-[#780107]/25 bg-[#780107]/[0.06] px-3.5 py-2.5 text-[12.5px] font-semibold text-[#780107]">
              {formError}
            </div>
          ) : null}

          <FormSection title="সদস্যের তথ্য">
            <div className="grid gap-3.5 sm:grid-cols-2">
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

            <label className="flex min-h-[36px] items-center gap-2 text-[12.5px] font-semibold text-[#202923]">
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
              />
              Published
            </label>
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
