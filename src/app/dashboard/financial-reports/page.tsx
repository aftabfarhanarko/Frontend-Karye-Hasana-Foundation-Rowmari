"use client";

import { useMemo, useState } from "react";
import { ArrowDownLeft, ArrowUpRight, Download, Loader2, Pencil, Plus, Trash2, Wallet } from "lucide-react";
import {
  ActionMenu,
  ConfirmationDialog,
  DataTable,
  EmptyState,
  ErrorState,
  FilterDropdown,
  FormInput,
  FormSection,
  FormSelect,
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
  inputClass,
} from "@/components/dashboard/AdminUi";
import type { AdminFinancialEntry } from "@/lib/api/foundation-types";
import {
  useCreateAdminFinancialEntryMutation,
  useDeleteAdminFinancialEntryMutation,
  useGetAdminFinancialReportsQuery,
  useUpdateAdminFinancialEntryMutation,
} from "@/store/redux/kjfrApi";
import { useAdminStore } from "@/store/use-admin-store";
import { formatBdt, normalizeDigits } from "@/lib/utils/format";

const PAGE_SIZE = 10;

export default function DashboardFinancialReportsPage() {
  const { data: entries = [], isLoading, isError, refetch } = useGetAdminFinancialReportsQuery();
  const [createEntry, { isLoading: creating }] = useCreateAdminFinancialEntryMutation();
  const [updateEntry, { isLoading: updating }] = useUpdateAdminFinancialEntryMutation();
  const [deleteEntry, { isLoading: deleting }] = useDeleteAdminFinancialEntryMutation();
  const pushToast = useAdminStore((s) => s.pushToast);

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [page, setPage] = useState(1);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AdminFinancialEntry | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminFinancialEntry | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const saving = creating || updating;

  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [type, setType] = useState<"income" | "expense">("income");
  const [category, setCategory] = useState("");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [fundName, setFundName] = useState("");
  const [reference, setReference] = useState("");
  const [isPublished, setIsPublished] = useState(true);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return entries.filter((e) => {
      if (typeFilter !== "ALL" && e.type !== typeFilter) return false;
      if (fromDate && e.date < fromDate) return false;
      if (toDate && e.date > toDate) return false;
      if (!q) return true;
      return (
        e.title.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q) ||
        e.fundName.toLowerCase().includes(q) ||
        e.reference.toLowerCase().includes(q)
      );
    });
  }, [entries, search, typeFilter, fromDate, toDate]);

  const totalIncome = filtered
    .filter((e) => e.type === "income")
    .reduce((sum, e) => sum + Number(e.amount), 0);
  const totalExpense = filtered
    .filter((e) => e.type === "expense")
    .reduce((sum, e) => sum + Number(e.amount), 0);
  const netBalance = totalIncome - totalExpense;
  const totalFlow = Math.max(1, totalIncome + totalExpense);
  const incomePct = Math.round((totalIncome / totalFlow) * 100);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const openCreate = () => {
    setFormError(null);
    setEditing(null);
    setDate(new Date().toISOString().slice(0, 10));
    setType("income");
    setCategory("");
    setTitle("");
    setAmount("");
    setFundName("");
    setReference(`FIN-${Date.now().toString().slice(-5)}`);
    setIsPublished(true);
    setOpen(true);
  };

  const openEdit = (item: AdminFinancialEntry) => {
    setFormError(null);
    setEditing(item);
    setDate(item.date);
    setType(item.type);
    setCategory(item.category);
    setTitle(item.title);
    setAmount(String(item.amount));
    setFundName(item.fundName);
    setReference(item.reference);
    setIsPublished(item.isPublished);
    setOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const num = Number(normalizeDigits(amount).replace(/,/g, "").trim());
    if (!Number.isFinite(num) || num <= 0) {
      setFormError("সঠিক ধনাত্মক টাকার পরিমাণ লিখুন।");
      return;
    }
    try {
      const payload = {
        date: date.trim(),
        type,
        category: category.trim(),
        title: title.trim(),
        amount: num.toFixed(2),
        fundName: fundName.trim(),
        reference: reference.trim(),
        isPublished,
      };
      if (editing) {
        await updateEntry({ id: editing.id, body: payload }).unwrap();
        pushToast({ title: "হিসাব এন্ট্রি আপডেট হয়েছে", variant: "success" });
      } else {
        await createEntry(payload).unwrap();
        pushToast({ title: "নতুন হিসাব এন্ট্রি যুক্ত হয়েছে", variant: "success" });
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
      await deleteEntry(deleteTarget.id).unwrap();
      pushToast({ title: "এন্ট্রি মুছে ফেলা হয়েছে", variant: "info" });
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

  const handleExportCsv = () => {
    const header = ["Date", "Type", "Title", "Category", "Fund", "Reference", "Amount"];
    const rows = filtered.map((e) => [
      e.date,
      e.type,
      `"${e.title.replace(/"/g, '""')}"`,
      `"${e.category.replace(/"/g, '""')}"`,
      `"${e.fundName.replace(/"/g, '""')}"`,
      e.reference,
      e.amount,
    ]);
    const csv = [header.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `kjfr-financial-report-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      <PageHeader
        breadcrumb={[{ label: "আর্থিক প্রতিবেদন" }]}
        title="আর্থিক প্রতিবেদন (আয়-ব্যয়)"
        description="ফাউন্ডেশনের আয় ও ব্যয়ের স্বচ্ছ আর্থিক বিবরণী ও খতিয়ান পরিচালনা করুন।"
        action={
          <>
            <SecondaryButton type="button" onClick={handleExportCsv} disabled={filtered.length === 0}>
              <Download className="h-4 w-4" />
              <span>CSV এক্সপোর্ট</span>
            </SecondaryButton>
            <PrimaryButton type="button" onClick={openCreate}>
              <Plus className="h-4 w-4" />
              <span>নতুন এন্ট্রি</span>
            </PrimaryButton>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
        <StatCard
          label="মোট আয় (Income)"
          value={formatBdt(totalIncome)}
          icon={<ArrowDownLeft className="h-4.5 w-4.5" />}
          tone="green"
        />
        <StatCard
          label="মোট ব্যয় (Expense)"
          value={formatBdt(totalExpense)}
          icon={<ArrowUpRight className="h-4.5 w-4.5" />}
          tone="red"
        />
        <StatCard
          label="নিট স্থিতি (Net Balance)"
          value={formatBdt(netBalance)}
          icon={<Wallet className="h-4.5 w-4.5" />}
          tone="neutral"
        />
      </div>

      {/* Subtle Income vs Expense Ratio Strip */}
      {entries.length > 0 ? (
        <div className="rounded-[12px] border border-[#E8ECE8] bg-white p-4">
          <div className="mb-2 flex items-center justify-between text-[12px]">
            <span className="font-semibold text-[#202923]">আয় বনাম ব্যয় অনুপাত</span>
            <span className="text-[#69736D]">
              আয় <strong className="text-[#028D47]">{incomePct}%</strong> • ব্যয়{" "}
              <strong className="text-[#780107]">{Math.max(0, 100 - incomePct)}%</strong>
            </span>
          </div>
          <div className="flex h-2 w-full overflow-hidden rounded-full bg-[#F5F7F4]">
            <div style={{ width: `${incomePct}%` }} className="bg-[#028D47]" />
            <div style={{ width: `${Math.max(0, 100 - incomePct)}%` }} className="bg-[#780107]" />
          </div>
        </div>
      ) : null}

      <TableToolbar
        search={
          <SearchInput
            value={search}
            onChange={(v) => {
              setSearch(v);
              setPage(1);
            }}
            placeholder="বিবরণ, খাত, তহবিল বা রেফারেন্স..."
          />
        }
        filters={
          <div className="flex flex-wrap items-center gap-2">
            <FilterDropdown
              label="ধরন"
              value={typeFilter}
              onChange={(v) => {
                setTypeFilter(v);
                setPage(1);
              }}
              options={[
                { value: "ALL", label: "সব এন্ট্রি" },
                { value: "income", label: "আয় (Income)" },
                { value: "expense", label: "ব্যয় (Expense)" },
              ]}
            />
            <input
              type="date"
              aria-label="শুরুর তারিখ"
              value={fromDate}
              onChange={(e) => {
                setFromDate(e.target.value);
                setPage(1);
              }}
              className={`${inputClass} w-auto`}
            />
            <input
              type="date"
              aria-label="শেষ তারিখ"
              value={toDate}
              onChange={(e) => {
                setToDate(e.target.value);
                setPage(1);
              }}
              className={`${inputClass} w-auto`}
            />
          </div>
        }
      />

      {isLoading ? (
        <LoadingSkeleton rows={4} />
      ) : isError ? (
        <ErrorState
          description="আর্থিক প্রতিবেদন লোড করা যায়নি।"
          onRetry={() => void refetch()}
        />
      ) : paginated.length === 0 ? (
        <EmptyState
          title="কোনো আর্থিক এন্ট্রি পাওয়া যায়নি"
          description="নতুন আয় বা ব্যয় যুক্ত করতে উপরের বাটনে ক্লিক করুন।"
        />
      ) : (
        <>
          <DataTable minWidth="min-w-[740px]">
            <thead>
              <tr className="border-b border-[#E8ECE8] bg-[#F7F8F6] text-[12px] font-semibold text-[#69736D]">
                <th className="px-4 py-3">তারিখ</th>
                <th className="px-4 py-3">বিবরণ ও খাত</th>
                <th className="px-4 py-3">তহবিল</th>
                <th className="px-4 py-3">ধরন</th>
                <th className="px-4 py-3 text-right">পরিমাণ (BDT)</th>
                <th className="px-4 py-3">রেফারেন্স</th>
                <th className="px-4 py-3 text-right">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8ECE8]">
              {paginated.map((e) => (
                <tr key={e.id} className="transition-colors hover:bg-[#F5F7F4]">
                  <td className="px-4 py-3 font-mono text-[12px] text-[#69736D]">{e.date}</td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-[#202923]">{e.title}</p>
                    <p className="text-[12px] text-[#69736D]">{e.category}</p>
                  </td>
                  <td className="px-4 py-3 text-[12.5px] text-[#69736D]">{e.fundName}</td>
                  <td className="px-4 py-3">
                    <StatusBadge
                      label={e.type === "income" ? "আয়" : "ব্যয়"}
                      variant={e.type === "income" ? "success" : "danger"}
                    />
                  </td>
                  <td
                    className={`px-4 py-3 text-right font-semibold tabular-nums ${
                      e.type === "income" ? "text-[#028D47]" : "text-[#780107]"
                    }`}
                  >
                    {e.type === "income" ? "+ " : "- "}
                    {formatBdt(Number(e.amount))}
                  </td>
                  <td className="px-4 py-3 font-mono text-[12px] text-[#69736D]">{e.reference}</td>
                  <td className="px-4 py-3 text-right">
                    <ActionMenu
                      items={[
                        {
                          label: "সম্পাদনা",
                          icon: <Pencil className="h-3.5 w-3.5" />,
                          onClick: () => openEdit(e),
                        },
                        {
                          label: "মুছে ফেলুন",
                          icon: <Trash2 className="h-3.5 w-3.5" />,
                          tone: "danger",
                          onClick: () => setDeleteTarget(e),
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
        title={editing ? "হিসাব সম্পাদনা" : "নতুন আয়/ব্যয় এন্ট্রি"}
        onClose={() => setOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          {formError ? (
            <div className="rounded-[10px] border border-[#780107]/25 bg-[#780107]/[0.06] px-3.5 py-2.5 text-[12.5px] font-semibold text-[#780107]">
              {formError}
            </div>
          ) : null}

          <FormSection title="হিসাবের বিবরণ">
            <div className="grid gap-3.5 sm:grid-cols-2">
              <FormInput
                label="তারিখ *"
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
              <FormSelect
                label="ধরন *"
                value={type}
                onChange={(e) => setType(e.target.value as "income" | "expense")}
              >
                <option value="income">আয় (Income)</option>
                <option value="expense">ব্যয় (Expense)</option>
              </FormSelect>
              <FormInput
                label="বিবরণ *"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <FormInput
                label="খাত (Category) *"
                type="text"
                required
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              />
              <FormInput
                label="পরিমাণ (BDT) *"
                type="text"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
              <FormInput
                label="তহবিলের নাম *"
                type="text"
                required
                value={fundName}
                onChange={(e) => setFundName(e.target.value)}
              />
              <FormInput
                label="রেফারেন্স নম্বর *"
                type="text"
                required
                value={reference}
                onChange={(e) => setReference(e.target.value)}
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
        title="এন্ট্রি মুছে ফেলুন"
        description={`আপনি কি নিশ্চিতভাবে "${deleteTarget?.title ?? ""}" মুছে ফেলতে চান?`}
        confirmLabel="মুছে ফেলুন"
        loading={deleting}
        onConfirm={() => void handleConfirmDelete()}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
}
