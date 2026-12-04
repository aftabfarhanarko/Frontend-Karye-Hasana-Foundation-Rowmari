"use client";

import { useMemo, useState } from "react";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import {
  ConfirmationDialog,
  EmptyState,
  ErrorState,
  FilterDropdown,
  FormInput,
  FormSelect,
  FormTextarea,
  LoadingSkeleton,
  Modal,
  PageHeader,
  PrimaryButton,
  SearchInput,
  SecondaryButton,
  StatusBadge,
} from "@/components/dashboard/AdminUi";
import type { AdminPaymentMethod, BackendPaymentMethodType } from "@/lib/api/admin";
import {
  useCreateAdminPaymentMethodMutation,
  useDeleteAdminPaymentMethodMutation,
  useGetAdminPaymentMethodsQuery,
  useUpdateAdminPaymentMethodMutation,
} from "@/store/redux/kjfrApi";
import { useAdminStore } from "@/store/use-admin-store";

export default function DashboardPaymentMethodsPage() {
  const { data: methods = [], isLoading, isError, refetch } = useGetAdminPaymentMethodsQuery();
  const [createMethod, { isLoading: creating }] = useCreateAdminPaymentMethodMutation();
  const [updateMethod, { isLoading: updating }] = useUpdateAdminPaymentMethodMutation();
  const [deleteMethod, { isLoading: deleting }] = useDeleteAdminPaymentMethodMutation();
  const pushToast = useAdminStore((s) => s.pushToast);

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AdminPaymentMethod | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminPaymentMethod | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const saving = creating || updating;

  const [type, setType] = useState<BackendPaymentMethodType>("BKASH");
  const [name, setName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountHolderName, setAccountHolderName] = useState("");
  const [bankName, setBankName] = useState("");
  const [branchName, setBranchName] = useState("");
  const [routingNumber, setRoutingNumber] = useState("");
  const [instructions, setInstructions] = useState("");
  const [displayOrder, setDisplayOrder] = useState(1);
  const [isActive, setIsActive] = useState(true);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return methods.filter((m) => {
      if (typeFilter !== "ALL" && m.type !== typeFilter) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.accountNumber.toLowerCase().includes(q) ||
        m.accountHolderName.toLowerCase().includes(q)
      );
    });
  }, [methods, search, typeFilter]);

  const openCreate = () => {
    setFormError(null);
    setEditing(null);
    setType("BKASH");
    setName("");
    setAccountNumber("");
    setAccountHolderName("");
    setBankName("");
    setBranchName("");
    setRoutingNumber("");
    setInstructions("");
    setDisplayOrder(methods.length + 1);
    setIsActive(true);
    setOpen(true);
  };

  const openEdit = (item: AdminPaymentMethod) => {
    setFormError(null);
    setEditing(item);
    setType(item.type);
    setName(item.name);
    setAccountNumber(item.accountNumber);
    setAccountHolderName(item.accountHolderName);
    setBankName(item.bankName ?? "");
    setBranchName(item.branchName ?? "");
    setRoutingNumber(item.routingNumber ?? "");
    setInstructions(item.instructions ?? "");
    setDisplayOrder(item.displayOrder);
    setIsActive(item.isActive);
    setOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    try {
      const payload = {
        type,
        name: name.trim(),
        accountNumber: accountNumber.trim(),
        accountHolderName: accountHolderName.trim(),
        bankName: type === "BANK_TRANSFER" ? bankName.trim() || null : null,
        branchName: type === "BANK_TRANSFER" ? branchName.trim() || null : null,
        routingNumber: type === "BANK_TRANSFER" ? routingNumber.trim() || null : null,
        instructions: instructions.trim() || null,
        displayOrder: Math.max(0, Number(displayOrder) || 0),
        isActive,
      };
      if (editing) {
        await updateMethod({ id: editing.id, body: payload }).unwrap();
        pushToast({ title: "পেমেন্ট মাধ্যম আপডেট হয়েছে", variant: "success" });
      } else {
        await createMethod(payload).unwrap();
        pushToast({ title: "নতুন পেমেন্ট মাধ্যম যুক্ত হয়েছে", variant: "success" });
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
      await deleteMethod(deleteTarget.id).unwrap();
      pushToast({ title: "পেমেন্ট মাধ্যম মুছে ফেলা হয়েছে", variant: "info" });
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
        title="পেমেন্ট মাধ্যমসমূহ"
        description="bKash, Nagad, Rocket এবং ব্যাংক অ্যাকাউন্ট পরিচালনা করুন।"
        action={
          <PrimaryButton type="button" onClick={openCreate}>
            <Plus className="h-4 w-4" />
            <span>নতুন মাধ্যম</span>
          </PrimaryButton>
        }
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="নাম বা অ্যাকাউন্ট নম্বর খুঁজুন..."
        />
        <FilterDropdown
          label="পেমেন্ট ধরন"
          value={typeFilter}
          onChange={setTypeFilter}
          options={[
            { value: "ALL", label: "সব মাধ্যম" },
            { value: "BKASH", label: "bKash" },
            { value: "NAGAD", label: "Nagad" },
            { value: "ROCKET", label: "Rocket" },
            { value: "BANK_TRANSFER", label: "Bank Transfer" },
          ]}
        />
      </div>

      {isLoading ? (
        <LoadingSkeleton rows={4} />
      ) : isError ? (
        <ErrorState
          description="পেমেন্ট মাধ্যম তালিকা লোড করা যায়নি।"
          onRetry={() => void refetch()}
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          title="কোনো পেমেন্ট মাধ্যম পাওয়া যায়নি"
          description="নতুন পেমেন্ট মাধ্যম যুক্ত করতে উপরের বাটনে ক্লিক করুন।"
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((m) => (
            <div
              key={m.id}
              className="rounded-2xl border border-[#E8EAED] bg-white p-5 shadow-[0_1px_2px_rgba(23,32,42,0.04)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="truncate text-base font-bold text-[#17202A]">{m.name}</h3>
                  <p className="text-xs font-semibold text-[#B42332]">{m.type}</p>
                </div>
                <div className="flex shrink-0 gap-1.5">
                  <button
                    type="button"
                    onClick={() => openEdit(m)}
                    aria-label="সম্পাদনা"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8EAED] text-[#17202A] hover:bg-[#F7F8FA] cursor-pointer"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(m)}
                    aria-label="মুছে ফেলুন"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#B42332]/20 text-[#B42332] hover:bg-[#B42332]/5 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-3 space-y-1.5 rounded-xl bg-[#F7F8FA] p-3 text-xs text-[#17202A]">
                <p>
                  <span className="font-semibold text-[#687385]">অ্যাকাউন্ট নম্বর:</span>{" "}
                  <span className="font-mono font-bold">{m.accountNumber}</span>
                </p>
                <p>
                  <span className="font-semibold text-[#687385]">হোল্ডার:</span>{" "}
                  {m.accountHolderName}
                </p>
                {m.bankName ? (
                  <p>
                    <span className="font-semibold text-[#687385]">ব্যাংক:</span> {m.bankName} (
                    {m.branchName})
                  </p>
                ) : null}
              </div>

              <div className="mt-3">
                <StatusBadge
                  label={m.isActive ? "Active" : "Inactive"}
                  variant={m.isActive ? "success" : "neutral"}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={open}
        title={editing ? "পেমেন্ট মাধ্যম সম্পাদনা" : "নতুন পেমেন্ট মাধ্যম"}
        onClose={() => setOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          {formError ? (
            <div className="rounded-xl border border-[#B42332]/25 bg-[#B42332]/5 px-3.5 py-2.5 text-xs font-semibold text-[#B42332]">
              {formError}
            </div>
          ) : null}

          <div className="grid gap-4 sm:grid-cols-2">
            <FormSelect
              label="ধরন *"
              value={type}
              onChange={(e) => setType(e.target.value as BackendPaymentMethodType)}
            >
              <option value="BKASH">BKASH</option>
              <option value="NAGAD">NAGAD</option>
              <option value="ROCKET">ROCKET</option>
              <option value="BANK_TRANSFER">BANK_TRANSFER</option>
            </FormSelect>
            <FormInput
              label="নাম *"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <FormInput
              label="অ্যাকাউন্ট নম্বর *"
              type="text"
              required
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
            />
            <FormInput
              label="অ্যাকাউন্ট হোল্ডার *"
              type="text"
              required
              value={accountHolderName}
              onChange={(e) => setAccountHolderName(e.target.value)}
            />
          </div>

          {type === "BANK_TRANSFER" ? (
            <div className="grid gap-4 sm:grid-cols-3">
              <FormInput
                label="ব্যাংকের নাম"
                type="text"
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
              />
              <FormInput
                label="শাখা"
                type="text"
                value={branchName}
                onChange={(e) => setBranchName(e.target.value)}
              />
              <FormInput
                label="রাউটিং নম্বর"
                type="text"
                value={routingNumber}
                onChange={(e) => setRoutingNumber(e.target.value)}
              />
            </div>
          ) : null}

          <FormTextarea
            label="নির্দেশনা"
            rows={3}
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
          />

          <div className="flex flex-wrap items-center gap-6">
            <div className="w-32">
              <FormInput
                label="Order"
                type="number"
                value={displayOrder}
                onChange={(e) => setDisplayOrder(Number(e.target.value))}
              />
            </div>
            <label className="mt-5 flex min-h-[36px] items-center gap-2 text-xs font-semibold text-[#17202A]">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
              />
              Active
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
        title="পেমেন্ট মাধ্যম মুছে ফেলুন"
        description={`আপনি কি নিশ্চিতভাবে "${deleteTarget?.name ?? ""}" মুছে ফেলতে চান?`}
        confirmLabel="মুছে ফেলুন"
        loading={deleting}
        onConfirm={() => void handleConfirmDelete()}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
}
