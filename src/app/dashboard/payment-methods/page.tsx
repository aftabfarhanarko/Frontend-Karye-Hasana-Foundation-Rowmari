"use client";

import { useState } from "react";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import {
  Modal,
  PageHeader,
  StatusBadge,
  inputClass,
  textareaClass,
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
  const { data: methods = [] } = useGetAdminPaymentMethodsQuery();
  const [createMethod, { isLoading: creating }] = useCreateAdminPaymentMethodMutation();
  const [updateMethod, { isLoading: updating }] = useUpdateAdminPaymentMethodMutation();
  const [deleteMethod] = useDeleteAdminPaymentMethodMutation();
  const pushToast = useAdminStore((s) => s.pushToast);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AdminPaymentMethod | null>(null);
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
      pushToast({
        title: "সংরক্ষণ ব্যর্থ হয়েছে",
        description: msg,
        variant: "error",
      });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("এই পেমেন্ট মাধ্যমটি মুছে ফেলতে চান?")) return;
    try {
      await deleteMethod(id).unwrap();
      pushToast({ title: "পেমেন্ট মাধ্যম মুছে ফেলা হয়েছে", variant: "info" });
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
    <div>
      <PageHeader
        title="পেমেন্ট মাধ্যমসমূহ"
        description="bKash, Nagad, Rocket এবং ব্যাংক অ্যাকাউন্ট পরিচালনা করুন।"
        action={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#078747] px-4 py-2 text-xs font-bold text-white hover:bg-[#066e3a] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>নতুন মাধ্যম</span>
          </button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2">
        {methods.map((m) => (
          <div key={m.id} className="rounded-xl border border-[#DCE5DF] bg-white p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-extrabold text-[#202923]">{m.name}</h3>
                <p className="text-xs font-semibold text-[#078747]">{m.type}</p>
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => openEdit(m)}
                  className="rounded-lg border border-[#DCE5DF] p-1.5 text-[#35453C] hover:text-[#078747] cursor-pointer"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => void handleDelete(m.id)}
                  className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-3 space-y-1 text-xs text-[#35453C]">
              <p>
                <span className="font-bold">অ্যাকাউন্ট নম্বর:</span> {m.accountNumber}
              </p>
              <p>
                <span className="font-bold">অ্যাকাউন্ট হোল্ডার:</span> {m.accountHolderName}
              </p>
              {m.bankName ? (
                <p>
                  <span className="font-bold">ব্যাংক:</span> {m.bankName} ({m.branchName})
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

      <Modal
        open={open}
        title={editing ? "পেমেন্ট মাধ্যম সম্পাদনা" : "নতুন পেমেন্ট মাধ্যম"}
        onClose={() => setOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          {formError ? (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
              {formError}
            </div>
          ) : null}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold">ধরন *</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as BackendPaymentMethodType)}
                className={inputClass}
              >
                <option value="BKASH">BKASH</option>
                <option value="NAGAD">NAGAD</option>
                <option value="ROCKET">ROCKET</option>
                <option value="BANK_TRANSFER">BANK_TRANSFER</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold">নাম *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold">অ্যাকাউন্ট নম্বর *</label>
              <input
                type="text"
                required
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold">অ্যাকাউন্ট হোল্ডার *</label>
              <input
                type="text"
                required
                value={accountHolderName}
                onChange={(e) => setAccountHolderName(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          {type === "BANK_TRANSFER" ? (
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-bold">ব্যাংকের নাম</label>
                <input
                  type="text"
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold">শাখা</label>
                <input
                  type="text"
                  value={branchName}
                  onChange={(e) => setBranchName(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold">রাউটিং নম্বর</label>
                <input
                  type="text"
                  value={routingNumber}
                  onChange={(e) => setRoutingNumber(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          ) : null}

          <div>
            <label className="mb-1 block text-xs font-bold">নির্দেশনা</label>
            <textarea
              rows={3}
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              className={textareaClass}
            />
          </div>

          <div className="flex items-center gap-6">
            <div className="w-32">
              <label className="mb-1 block text-xs font-bold">Order</label>
              <input
                type="number"
                value={displayOrder}
                onChange={(e) => setDisplayOrder(Number(e.target.value))}
                className={inputClass}
              />
            </div>
            <label className="mt-4 flex items-center gap-2 text-xs font-bold">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
              />
              Active
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg border border-[#DCE5DF] px-4 py-2 text-xs font-bold cursor-pointer"
            >
              বাতিল
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#078747] px-4 py-2 text-xs font-bold text-white hover:bg-[#066e3a] cursor-pointer"
            >
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
              <span>সংরক্ষণ করুন</span>
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
