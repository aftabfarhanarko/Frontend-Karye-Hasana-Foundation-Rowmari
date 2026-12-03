"use client";

import { useState } from "react";
import { Building2, CreditCard, Plus, ShieldCheck } from "lucide-react";
import type { AdminPaymentMethodFormValues } from "@/app/dashboard/_validations/dashboard";
import {
  adminPaymentMethodService,
  maskAccountNumber,
} from "@/app/dashboard/_services";
import { useDashboardDataStore, useDashboardUiStore } from "@/app/dashboard/_stores";
import type { AdminPaymentMethod } from "@/app/dashboard/_types";
import {
  ConfirmDialog,
  PageHeader,
  RowActions,
  StatusBadge,
} from "@/app/dashboard/_components/shared";
import { DataTable, type DataTableColumn } from "@/app/dashboard/_components/tables/DataTable";
import { PaymentMethodFormDrawer } from "@/app/dashboard/_components/features/payment-methods/PaymentMethodFormDrawer";
import { Button } from "@/components/ui/Button";

export default function DashboardPaymentMethodsPage() {
  const paymentMethods = useDashboardDataStore((s) => s.paymentMethods);
  const upsertPaymentMethod = useDashboardDataStore((s) => s.upsertPaymentMethod);
  const pushToast = useDashboardUiStore((s) => s.pushToast);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingMethod, setEditingMethod] = useState<AdminPaymentMethod | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminPaymentMethod | null>(null);

  const handleSubmitMethod = async (values: AdminPaymentMethodFormValues) => {
    await adminPaymentMethodService.saveMethod(values, editingMethod?.id);
    setDrawerOpen(false);
    pushToast({
      title: editingMethod ? "পেমেন্ট মাধ্যম হালনাগাদ হয়েছে" : "নতুন পেমেন্ট মাধ্যম যুক্ত হয়েছে",
      description: values.name,
      variant: "success",
    });
  };

  const handleToggleActive = (method: AdminPaymentMethod) => {
    upsertPaymentMethod({
      ...method,
      isActive: !method.isActive,
      updatedAt: new Date().toISOString(),
    });
    pushToast({
      title: !method.isActive ? `${method.name} সক্রিয় করা হয়েছে` : `${method.name} নিষ্ক্রিয় করা হয়েছে`,
      variant: "info",
    });
  };

  const sortedMethods = [...paymentMethods].sort((a, b) => a.displayOrder - b.displayOrder);

  const columns: DataTableColumn<AdminPaymentMethod>[] = [
    {
      key: "code",
      header: "Logo / Icon",
      render: (row) => (
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] text-[#078747]">
          {row.code === "bank_transfer" ? (
            <Building2 className="h-5 w-5" aria-hidden="true" />
          ) : (
            <CreditCard className="h-5 w-5" aria-hidden="true" />
          )}
        </div>
      ),
    },
    {
      key: "name",
      header: "Method Name",
      render: (row) => (
        <div>
          <p className="font-bold text-[#202923]">{row.name}</p>
          {row.bankName ? <p className="text-xs text-[#68746C]">{row.bankName}</p> : null}
        </div>
      ),
    },
    {
      key: "accountHolderName",
      header: "Account Holder",
      render: (row) => (
        <span className="text-xs font-semibold text-[#202923]">{row.accountHolderName}</span>
      ),
    },
    {
      key: "accountNumber",
      header: "Recipient Account",
      render: (row) => (
        <div>
          <span className="rounded bg-[#F8FAF8] px-2.5 py-1 font-mono text-xs font-bold text-[#202923]">
            {maskAccountNumber(row.accountNumber)}
          </span>
          <p className="mt-0.5 text-[10px] text-[#68746C]">সম্পূর্ণ নম্বর এডিটে দৃশ্যমান</p>
        </div>
      ),
    },
    {
      key: "paymentType",
      header: "Payment Type",
      render: (row) => <span className="text-xs text-[#68746C]">{row.paymentType}</span>,
    },
    {
      key: "isActive",
      header: "Status",
      render: (row) => (
        <button type="button" onClick={() => handleToggleActive(row)} className="cursor-pointer">
          <StatusBadge status={row.isActive ? "ACTIVE" : "INACTIVE"} />
        </button>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      align: "right",
      render: (row) => (
        <RowActions
          itemLabel={row.name}
          onEdit={() => {
            setEditingMethod(row);
            setDrawerOpen(true);
          }}
          onDelete={() => setDeleteTarget(row)}
        />
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Payment Methods"
        description="bKash, Nagad, Rocket এবং Bank Transfer-এর ম্যানুয়াল প্রাপক অ্যাকাউন্ট ও নির্দেশনা ব্যবস্থাপনা।"
        badgeText="Manual Verification Only"
        actions={
          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={() => {
              setEditingMethod(null);
              setDrawerOpen(true);
            }}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Payment Method</span>
          </Button>
        }
      />

      <div className="flex items-start gap-3 rounded-xl border border-[#078747]/25 bg-white p-4 text-xs text-[#68746C] sm:text-sm">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#078747]" aria-hidden="true" />
        <p>
          নিরাপত্তার স্বার্থে টেবিলে অ্যাকাউন্ট নম্বর আংশিকভাবে মাস্ক করা থাকে। পূর্ণাঙ্গ অ্যাকাউন্ট নম্বর দেখতে বা পরিবর্তন করতে নির্ধারিত পদ্ধতির Edit বাটনে ক্লিক করুন। এখানে কোনো পেমেন্ট গেটওয়ে API ক্রেডেনশিয়াল ব্যবহৃত হয় না।
        </p>
      </div>

      <DataTable data={sortedMethods} columns={columns} keyExtractor={(row) => row.id} />

      <PaymentMethodFormDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        editingMethod={editingMethod}
        nextOrder={paymentMethods.length + 1}
        onSubmitMethod={handleSubmitMethod}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title="পেমেন্ট মাধ্যম মুছে ফেলবেন?"
        description={`"${deleteTarget?.name ?? ""}" পেমেন্ট তালিকা থেকে মুছে ফেলা হবে।`}
        confirmLabel="হ্যাঁ, মুছে ফেলুন"
        variant="danger"
        onConfirm={async () => {
          if (!deleteTarget) return;
          await adminPaymentMethodService.removeMethod(deleteTarget.id);
          pushToast({ title: "পেমেন্ট মাধ্যম মুছে ফেলা হয়েছে", variant: "info" });
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}
