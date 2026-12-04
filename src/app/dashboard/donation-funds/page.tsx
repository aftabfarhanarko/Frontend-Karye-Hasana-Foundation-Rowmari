"use client";

import { useMemo, useState } from "react";
import { Coins, HeartHandshake, ImageIcon, Loader2, Pencil, Plus, Trash2, Wallet } from "lucide-react";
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
  StatCard,
  StatusBadge,
  TableToolbar,
  ViewModeToggle,
} from "@/components/dashboard/AdminUi";
import type { AdminDonationFund } from "@/lib/api/admin";
import {
  useCreateAdminFundMutation,
  useDeleteAdminFundMutation,
  useGetAdminFundsQuery,
  useUpdateAdminFundMutation,
} from "@/store/redux/kjfrApi";
import { useAdminStore } from "@/store/use-admin-store";
import { formatBdt, normalizeDigits, toBengaliDigits } from "@/lib/utils/format";

const PAGE_SIZE = 8;

function isQardFund(fund: AdminDonationFund) {
  return (
    fund.slug.toLowerCase().includes("qard") ||
    fund.title.includes("কর্জে হাসানা") ||
    (fund.titleEn ?? "").toLowerCase().includes("qard")
  );
}

export default function DashboardDonationFundsPage() {
  const { data: funds = [], isLoading, isError, refetch } = useGetAdminFundsQuery();
  const [createFund, { isLoading: creating }] = useCreateAdminFundMutation();
  const [updateFund, { isLoading: updating }] = useUpdateAdminFundMutation();
  const [deleteFund, { isLoading: deleting }] = useDeleteAdminFundMutation();
  const pushToast = useAdminStore((s) => s.pushToast);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [viewMode, setViewMode] = useState<"card" | "table">("card");
  const [page, setPage] = useState(1);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AdminDonationFund | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminDonationFund | null>(null);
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

  // Separate accounting balances between General Humanitarian Funds and Qard Hasanah Capital
  const qardTotal = funds
    .filter(isQardFund)
    .reduce((sum, f) => sum + Number(f.verifiedRaisedAmount ?? 0), 0);
  const humanitarianTotal = funds
    .filter((f) => !isQardFund(f))
    .reduce((sum, f) => sum + Number(f.verifiedRaisedAmount ?? 0), 0);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return funds.filter((f) => {
      if (statusFilter === "PUBLISHED" && !f.isPublished) return false;
      if (statusFilter === "DRAFT" && f.isPublished) return false;
      if (statusFilter === "FEATURED" && !f.isFeatured) return false;
      if (!q) return true;
      return (
        f.title.toLowerCase().includes(q) ||
        (f.titleEn ?? "").toLowerCase().includes(q) ||
        f.slug.toLowerCase().includes(q)
      );
    });
  }, [funds, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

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
      pushToast({ title: "সংরক্ষণ ব্যর্থ হয়েছে", description: msg, variant: "error" });
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteFund(deleteTarget.id).unwrap();
      pushToast({ title: "তহবিল মুছে ফেলা হয়েছে", variant: "info" });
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
        breadcrumb={[{ label: "অনুদান তহবিলসমূহ" }]}
        title="অনুদান তহবিলসমূহ"
        description="স্থায়ী মানবিক তহবিল এবং ফেরতযোগ্য কর্জে হাসানা তহবিলের হিসাব পৃথকভাবে পরিচালনা করুন।"
        action={
          <PrimaryButton type="button" onClick={openCreate}>
            <Plus className="h-4 w-4" />
            <span>নতুন তহবিল</span>
          </PrimaryButton>
        }
      />

      {/* Separate Accounting Summary */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
        <StatCard
          label="সক্রিয় অনুদান তহবিল"
          value={toBengaliDigits(funds.filter((f) => f.isActive).length)}
          sublabel={`মোট তালিকাভুক্ত তহবিল: ${toBengaliDigits(funds.length)}টি`}
          icon={<Wallet className="h-4.5 w-4.5" />}
          tone="neutral"
        />
        <StatCard
          label="মানবিক সহায়তা তহবিল (স্থায়ী)"
          value={formatBdt(humanitarianTotal)}
          sublabel="সাধারণ দান, শিক্ষা ও জরুরি ত্রাণ"
          icon={<HeartHandshake className="h-4.5 w-4.5" />}
          tone="red"
        />
        <StatCard
          label="কর্জে হাসানা মূলধন (আবর্তনশীল)"
          value={formatBdt(qardTotal)}
          sublabel="সুদমুক্ত ফেরতযোগ্য তহবিল (পৃথক খাত)"
          icon={<Coins className="h-4.5 w-4.5" />}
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
            placeholder="তহবিলের নাম বা slug খুঁজুন..."
          />
        }
        filters={
          <FilterDropdown
            label="তহবিল ফিল্টার"
            value={statusFilter}
            onChange={(v) => {
              setStatusFilter(v);
              setPage(1);
            }}
            options={[
              { value: "ALL", label: "সব তহবিল" },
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
        <ErrorState description="তহবিল তালিকা লোড করা যায়নি।" onRetry={() => void refetch()} />
      ) : paginated.length === 0 ? (
        <EmptyState
          title="কোনো তহবিল পাওয়া যায়নি"
          description="নতুন তহবিল তৈরি করতে উপরের বাটনে ক্লিক করুন।"
        />
      ) : (
        <>
          {viewMode === "card" ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {paginated.map((f) => {
                const raised = Number(f.verifiedRaisedAmount ?? 0);
                const target = f.targetAmount ? Number(f.targetAmount) : 0;
                const progress = target > 0 ? Math.min(100, Math.round((raised / target) * 100)) : 0;
                const qard = isQardFund(f);
                return (
                  <div
                    key={f.id}
                    className="flex flex-col justify-between rounded-[12px] border border-[#E8ECE8] bg-white p-5 transition-colors hover:border-[#D7DDD7]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          {f.imageUrl ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={f.imageUrl}
                              alt={f.title}
                              className="h-12 w-12 shrink-0 rounded-[10px] border border-[#E8ECE8] object-cover"
                            />
                          ) : (
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] border border-[#E8ECE8] bg-[#F8F9F7] text-[#69736D]">
                              <ImageIcon className="h-5 w-5" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <h3 className="truncate text-[15px] font-semibold text-[#202923]">
                                {f.title}
                              </h3>
                            </div>
                            <p className="font-mono text-[11.5px] text-[#69736D]">/{f.slug}</p>
                          </div>
                        </div>

                        <ActionMenu
                          items={[
                            {
                              label: "সম্পাদনা করুন",
                              icon: <Pencil className="h-3.5 w-3.5" />,
                              onClick: () => openEdit(f),
                            },
                            {
                              label: "মুছে ফেলুন",
                              icon: <Trash2 className="h-3.5 w-3.5" />,
                              tone: "danger",
                              onClick: () => setDeleteTarget(f),
                            },
                          ]}
                        />
                      </div>

                      <p className="mt-3 line-clamp-2 text-[12.5px] leading-relaxed text-[#69736D]">
                        {f.shortDescription || f.descriptionBn}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        <StatusBadge
                          label={qard ? "কর্জে হাসানা মূলধন" : "মানবিক তহবিল"}
                          variant={qard ? "success" : "info"}
                        />
                        <StatusBadge
                          label={f.isPublished ? "Published" : "Draft"}
                          variant={f.isPublished ? "success" : "neutral"}
                        />
                        {!f.isDonationEnabled ? (
                          <StatusBadge label="Donation Off" variant="warning" />
                        ) : null}
                      </div>
                    </div>

                    <div className="mt-4 border-t border-[#E8ECE8] pt-3">
                      {target > 0 ? (
                        <div className="mb-2 h-1.5 w-full overflow-hidden rounded-full bg-[#F5F7F4]">
                          <div
                            style={{ width: `${progress}%` }}
                            className="h-full bg-[#028D47]"
                          />
                        </div>
                      ) : null}
                      <div className="flex items-center justify-between text-[12px]">
                        <span className="font-semibold tabular-nums text-[#028D47]">
                          সংগৃহীত: {formatBdt(raised)}
                        </span>
                        <span className="tabular-nums text-[#69736D]">
                          লক্ষ্য: {target > 0 ? formatBdt(target) : "নির্ধারিত নয়"}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <DataTable minWidth="min-w-[680px]">
              <thead>
                <tr className="border-b border-[#E8ECE8] bg-[#F7F8F6] text-[12px] font-semibold text-[#69736D]">
                  <th className="px-4 py-3">তহবিল</th>
                  <th className="px-4 py-3">খাত / ধরন</th>
                  <th className="px-4 py-3 text-right">সংগৃহীত / লক্ষ্যমাত্রা</th>
                  <th className="px-4 py-3">অবস্থা</th>
                  <th className="px-4 py-3 text-right">অ্যাকশন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8ECE8]">
                {paginated.map((f) => (
                  <tr key={f.id} className="transition-colors hover:bg-[#F5F7F4]">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {f.imageUrl ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={f.imageUrl}
                            alt={f.title}
                            className="h-9 w-9 shrink-0 rounded-lg border border-[#E8ECE8] object-cover"
                          />
                        ) : (
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E8ECE8] bg-[#F8F9F7] text-[#69736D]">
                            <ImageIcon className="h-4 w-4" />
                          </div>
                        )}
                        <div>
                          <p className="font-semibold text-[#202923]">{f.title}</p>
                          <p className="font-mono text-[11.5px] text-[#69736D]">/{f.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge
                        label={isQardFund(f) ? "কর্জে হাসানা" : "মানবিক সহায়তা"}
                        variant={isQardFund(f) ? "success" : "info"}
                      />
                    </td>
                    <td className="px-4 py-3 text-right text-[12.5px] tabular-nums">
                      <span className="font-semibold text-[#028D47]">
                        {formatBdt(Number(f.verifiedRaisedAmount ?? 0))}
                      </span>{" "}
                      <span className="text-[#929A94]">
                        / {f.targetAmount ? formatBdt(Number(f.targetAmount)) : "—"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1.5">
                        <StatusBadge
                          label={f.isPublished ? "Published" : "Draft"}
                          variant={f.isPublished ? "success" : "neutral"}
                        />
                        {f.isFeatured ? <StatusBadge label="Featured" variant="info" /> : null}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <ActionMenu
                        items={[
                          {
                            label: "সম্পাদনা",
                            icon: <Pencil className="h-3.5 w-3.5" />,
                            onClick: () => openEdit(f),
                          },
                          {
                            label: "মুছে ফেলুন",
                            icon: <Trash2 className="h-3.5 w-3.5" />,
                            tone: "danger",
                            onClick: () => setDeleteTarget(f),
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
        title={editing ? "তহবিল সম্পাদনা" : "নতুন অনুদান তহবিল"}
        onClose={() => setOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          {formError ? (
            <div className="rounded-[10px] border border-[#780107]/25 bg-[#780107]/[0.06] px-3.5 py-2.5 text-[12.5px] font-semibold text-[#780107]">
              {formError}
            </div>
          ) : null}

          <FormSection title="তহবিলের মৌলিক তথ্য">
            <div className="grid gap-3.5 sm:grid-cols-2">
              <FormInput
                label="বাংলা নাম *"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <FormInput
                label="ইংরেজি নাম"
                type="text"
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
              />
              <FormInput
                label="Slug"
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="clean-water-fund"
              />
              <FormInput
                label="লক্ষ্যমাত্রা (BDT)"
                type="text"
                value={targetAmount}
                onChange={(e) => setTargetAmount(e.target.value)}
                placeholder="500000"
              />
            </div>

            <FormInput
              label="সংক্ষিপ্ত বিবরণ"
              type="text"
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
            />

            <FormTextarea
              label="বিস্তারিত বিবরণ (বাংলা) *"
              required
              rows={4}
              value={descriptionBn}
              onChange={(e) => setDescriptionBn(e.target.value)}
            />
          </FormSection>

          <FormSection title="ছবি ও প্রকাশনা সেটিংস">
            <ImageUploadField
              label="কভার ছবি"
              value={imageUrl}
              onChange={setImageUrl}
              folder="donation-funds"
            />

            <div className="grid gap-3 sm:grid-cols-2">
              <FormInput
                label="Display Order"
                type="number"
                min={0}
                value={displayOrder}
                onChange={(e) => setDisplayOrder(Number(e.target.value))}
              />
            </div>

            <div className="flex flex-wrap gap-4 text-[12.5px] font-semibold text-[#202923]">
              <label className="flex min-h-[36px] items-center gap-2">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                />
                Active
              </label>
              <label className="flex min-h-[36px] items-center gap-2">
                <input
                  type="checkbox"
                  checked={isPublished}
                  onChange={(e) => setIsPublished(e.target.checked)}
                />
                Published
              </label>
              <label className="flex min-h-[36px] items-center gap-2">
                <input
                  type="checkbox"
                  checked={isDonationEnabled}
                  onChange={(e) => setIsDonationEnabled(e.target.checked)}
                />
                Donation Enabled
              </label>
              <label className="flex min-h-[36px] items-center gap-2">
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
        title="তহবিল মুছে ফেলুন"
        description={`আপনি কি নিশ্চিতভাবে "${deleteTarget?.title ?? ""}" তহবিলটি মুছে ফেলতে চান?`}
        confirmLabel="মুছে ফেলুন"
        loading={deleting}
        onConfirm={() => void handleConfirmDelete()}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
}
