"use client";

import { useMemo, useState } from "react";
import { Loader2, Megaphone, Pencil, Pin, Plus, Trash2 } from "lucide-react";
import {
  ActionMenu,
  ConfirmationDialog,
  DataTable,
  EmptyState,
  ErrorState,
  FormInput,
  FormSection,
  FormSelect,
  FormTextarea,
  LoadingSkeleton,
  Modal,
  PageHeader,
  PaginationBar,
  PrimaryButton,
  SearchInput,
  SecondaryButton,
  StatusBadge,
  TableToolbar,
} from "@/components/dashboard/AdminUi";
import type { AdminNotice } from "@/lib/api/foundation-types";
import {
  useCreateAdminNoticeMutation,
  useDeleteAdminNoticeMutation,
  useGetAdminNoticesQuery,
  useUpdateAdminNoticeMutation,
} from "@/store/redux/kjfrApi";
import { useAdminStore } from "@/store/use-admin-store";
import { formatBengaliDate } from "@/lib/utils/format";

const PAGE_SIZE = 10;

export default function DashboardNoticesPage() {
  const { data: notices = [], isLoading, isError, refetch } = useGetAdminNoticesQuery();
  const [createNotice, { isLoading: creating }] = useCreateAdminNoticeMutation();
  const [updateNotice, { isLoading: updating }] = useUpdateAdminNoticeMutation();
  const [deleteNotice, { isLoading: deleting }] = useDeleteAdminNoticeMutation();
  const pushToast = useAdminStore((s) => s.pushToast);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AdminNotice | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminNotice | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const saving = creating || updating;

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("জরুরি বিজ্ঞপ্তি");
  const [summary, setSummary] = useState("");
  const [details, setDetails] = useState("");
  const [isPinned, setIsPinned] = useState(false);
  const [isPublished, setIsPublished] = useState(true);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return notices;
    return notices.filter(
      (n) => n.title.toLowerCase().includes(q) || n.category.toLowerCase().includes(q),
    );
  }, [notices, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const openCreate = () => {
    setFormError(null);
    setEditing(null);
    setTitle("");
    setCategory("জরুরি বিজ্ঞপ্তি");
    setSummary("");
    setDetails("");
    setIsPinned(false);
    setIsPublished(true);
    setOpen(true);
  };

  const openEdit = (item: AdminNotice) => {
    setFormError(null);
    setEditing(item);
    setTitle(item.title);
    setCategory(item.category);
    setSummary(item.summary);
    setDetails(item.details);
    setIsPinned(item.isPinned);
    setIsPublished(item.isPublished);
    setOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    try {
      const payload = {
        title: title.trim(),
        category: category.trim(),
        summary: summary.trim(),
        details: details.trim(),
        isPinned,
        isPublished,
      };
      if (editing) {
        await updateNotice({ id: editing.id, body: payload }).unwrap();
        pushToast({ title: "নোটিশ আপডেট হয়েছে", variant: "success" });
      } else {
        await createNotice(payload).unwrap();
        pushToast({ title: "নতুন নোটিশ প্রকাশিত হয়েছে", variant: "success" });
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
      await deleteNotice(deleteTarget.id).unwrap();
      pushToast({ title: "নোটিশ মুছে ফেলা হয়েছে", variant: "info" });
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
        breadcrumb={[{ label: "নোটিশ বোর্ড" }]}
        title="নোটিশ বোর্ড"
        description="ফাউন্ডেশনের জরুরি বিজ্ঞপ্তি, সভা ও আনুষ্ঠানিক ঘোষণা প্রকাশ ও পরিচালনা করুন।"
        action={
          <PrimaryButton type="button" onClick={openCreate}>
            <Plus className="h-4 w-4" />
            <span>নতুন নোটিশ</span>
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
            placeholder="নোটিশের শিরোনাম বা ক্যাটাগরি খুঁজুন..."
          />
        }
      />

      {isLoading ? (
        <LoadingSkeleton rows={4} />
      ) : isError ? (
        <ErrorState description="নোটিশ লোড করা যায়নি।" onRetry={() => void refetch()} />
      ) : paginated.length === 0 ? (
        <EmptyState
          title="কোনো নোটিশ পাওয়া যায়নি"
          description="নতুন নোটিশ যোগ করতে উপরের বাটনে ক্লিক করুন।"
        />
      ) : (
        <>
          <DataTable minWidth="min-w-[660px]">
            <thead>
              <tr className="border-b border-[#E8ECE8] bg-[#F7F8F6] text-[12px] font-semibold text-[#69736D]">
                <th className="px-4 py-3">শিরোনাম ও সারসংক্ষেপ</th>
                <th className="px-4 py-3">ক্যাটাগরি</th>
                <th className="px-4 py-3">প্রকাশের তারিখ</th>
                <th className="px-4 py-3">অবস্থা</th>
                <th className="px-4 py-3 text-right">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8ECE8]">
              {paginated.map((n) => (
                <tr key={n.id} className="transition-colors hover:bg-[#F5F7F4]">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {n.isPinned ? (
                        <Pin className="h-3.5 w-3.5 shrink-0 text-[#780107]" />
                      ) : (
                        <Megaphone className="h-3.5 w-3.5 shrink-0 text-[#929A94]" />
                      )}
                      <span className="font-semibold text-[#202923]">{n.title}</span>
                    </div>
                    <p className="mt-0.5 line-clamp-1 pl-5.5 text-[12px] text-[#69736D]">
                      {n.summary}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge label={n.category} variant="neutral" />
                  </td>
                  <td className="px-4 py-3 text-[12px] text-[#69736D]">
                    {formatBengaliDate(n.publishedAt)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1.5">
                      <StatusBadge
                        label={n.isPublished ? "Published" : "Draft"}
                        variant={n.isPublished ? "success" : "neutral"}
                      />
                      {n.isPinned ? <StatusBadge label="Pinned" variant="info" /> : null}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <ActionMenu
                      items={[
                        {
                          label: "সম্পাদনা",
                          icon: <Pencil className="h-3.5 w-3.5" />,
                          onClick: () => openEdit(n),
                        },
                        {
                          label: "মুছে ফেলুন",
                          icon: <Trash2 className="h-3.5 w-3.5" />,
                          tone: "danger",
                          onClick: () => setDeleteTarget(n),
                        },
                      ]}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </DataTable>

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
        title={editing ? "নোটিশ সম্পাদনা" : "নতুন নোটিশ"}
        onClose={() => setOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          {formError ? (
            <div className="rounded-[10px] border border-[#780107]/25 bg-[#780107]/[0.06] px-3.5 py-2.5 text-[12.5px] font-semibold text-[#780107]">
              {formError}
            </div>
          ) : null}

          <FormSection title="নোটিশের তথ্য">
            <div className="grid gap-3.5 sm:grid-cols-2">
              <FormInput
                label="নোটিশ শিরোনাম *"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <FormSelect
                label="ক্যাটাগরি"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="জরুরি বিজ্ঞপ্তি">জরুরি বিজ্ঞপ্তি</option>
                <option value="আর্থিক স্বচ্ছতা">আর্থিক স্বচ্ছতা</option>
                <option value="সভা ও কার্যক্রম">সভা ও কার্যক্রম</option>
                <option value="সাধারণ ঘোষণা">সাধারণ ঘোষণা</option>
              </FormSelect>
            </div>
            <FormTextarea
              label="সংক্ষিপ্ত সারসংক্ষেপ *"
              required
              rows={2}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
            />
            <FormTextarea
              label="বিস্তারিত বিবরণ *"
              required
              rows={4}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
            />

            <div className="flex flex-wrap gap-6 text-[12.5px] font-semibold text-[#202923]">
              <label className="flex min-h-[36px] items-center gap-2">
                <input
                  type="checkbox"
                  checked={isPinned}
                  onChange={(e) => setIsPinned(e.target.checked)}
                />
                Pinned (শীর্ষে পিন করুন)
              </label>
              <label className="flex min-h-[36px] items-center gap-2">
                <input
                  type="checkbox"
                  checked={isPublished}
                  onChange={(e) => setIsPublished(e.target.checked)}
                />
                Published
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
        title="নোটিশ মুছে ফেলুন"
        description={`আপনি কি নিশ্চিতভাবে "${deleteTarget?.title ?? ""}" নোটিশটি মুছে ফেলতে চান?`}
        confirmLabel="মুছে ফেলুন"
        loading={deleting}
        onConfirm={() => void handleConfirmDelete()}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
}
