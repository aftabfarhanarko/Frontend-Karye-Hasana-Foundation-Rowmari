"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Building2, CreditCard, Edit3, Plus, ShieldCheck, Trash2 } from "lucide-react";
import {
  adminPaymentMethodSchema,
  type AdminPaymentMethodFormValues,
} from "@/app/dashboard/_validations/dashboard";
import {
  adminPaymentMethodService,
  maskAccountNumber,
} from "@/app/dashboard/_services/payment-method.service";
import { useDashboardDataStore } from "@/app/dashboard/_stores/dashboard-data.store";
import { useDashboardUiStore } from "@/app/dashboard/_stores/dashboard-ui.store";
import type {
  AdminPaymentMethod,
  AdminPaymentMethodCode,
} from "@/app/dashboard/_types/payment-method.types";
import { PageHeader } from "@/app/dashboard/_components/shared/PageHeader";
import { StatusBadge } from "@/app/dashboard/_components/shared/StatusBadge";
import { FormDrawer } from "@/app/dashboard/_components/shared/FormDrawer";
import { ConfirmDialog } from "@/app/dashboard/_components/shared/ConfirmDialog";
import { DataTable, type DataTableColumn } from "@/app/dashboard/_components/tables/DataTable";
import { FilterDropdown } from "@/app/dashboard/_components/shared/FilterDropdown";
import { Button } from "@/components/ui/Button";

export default function DashboardPaymentMethodsPage() {
  const paymentMethods = useDashboardDataStore((s) => s.paymentMethods);
  const upsertPaymentMethod = useDashboardDataStore((s) => s.upsertPaymentMethod);
  const pushToast = useDashboardUiStore((s) => s.pushToast);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingMethod, setEditingMethod] = useState<AdminPaymentMethod | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminPaymentMethod | null>(null);

  const {
    register,
    control,
    setValue,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AdminPaymentMethodFormValues>({
    resolver: zodResolver(adminPaymentMethodSchema),
    mode: "onTouched",
    defaultValues: {
      code: "bkash",
      name: "bKash",
      paymentType: "Merchant / Send Money",
      accountNumber: "",
      accountHolderName: "কর্জে হাসানা ফাউন্ডেশন রৌমারী",
      bankName: "",
      branchName: "",
      routingNumber: "",
      instructions: "",
      additionalNotes: "",
      isActive: true,
      displayOrder: paymentMethods.length + 1,
    },
  });

  const selectedCode = useWatch({ control, name: "code" });

  const openCreateDrawer = () => {
    setEditingMethod(null);
    reset({
      code: "bkash",
      name: "bKash",
      paymentType: "Send Money / Payment",
      accountNumber: "",
      accountHolderName: "কর্জে হাসানা ফাউন্ডেশন রৌমারী",
      bankName: "",
      branchName: "",
      routingNumber: "",
      instructions: "",
      additionalNotes: "",
      isActive: true,
      displayOrder: paymentMethods.length + 1,
    });
    setDrawerOpen(true);
  };

  const openEditDrawer = (method: AdminPaymentMethod) => {
    setEditingMethod(method);
    reset({
      code: method.code,
      name: method.name,
      paymentType: method.paymentType,
      accountNumber: method.accountNumber,
      accountHolderName: method.accountHolderName,
      bankName: method.bankName ?? "",
      branchName: method.branchName ?? "",
      routingNumber: method.routingNumber ?? "",
      instructions: method.instructions,
      additionalNotes: method.additionalNotes ?? "",
      isActive: method.isActive,
      displayOrder: method.displayOrder,
    });
    setDrawerOpen(true);
  };

  const onSubmit = async (values: AdminPaymentMethodFormValues) => {
    await adminPaymentMethodService.saveMethod(values, editingMethod?.id);
    setDrawerOpen(false);
    pushToast({
      title: editingMethod ? "পেমেন্ট মাধ্যম হালনাগাদ হয়েছে" : "নতুন পেমেন্ট মাধ্যম যুক্ত হয়েছে",
      description: `${values.name} সংরক্ষিত হয়েছে।`,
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
      render: (row) => <span className="text-xs font-semibold text-[#202923]">{row.accountHolderName}</span>,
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
        <div className="flex items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={() => openEditDrawer(row)}
            aria-label={`${row.name} সম্পাদনা`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#DCE5DF] bg-white text-[#202923] hover:border-[#078747] hover:text-[#078747] cursor-pointer"
          >
            <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setDeleteTarget(row)}
            aria-label={`${row.name} মুছুন`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#DCE5DF] bg-white text-[#B91C1C] hover:border-[#B91C1C]/40 hover:bg-[#FEE2E2]/50 cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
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
          <Button type="button" variant="primary" size="md" onClick={openCreateDrawer}>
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

      <DataTable
        data={sortedMethods}
        columns={columns}
        keyExtractor={(row) => row.id}
      />

      <FormDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        title={editingMethod ? "পেমেন্ট মাধ্যম সম্পাদনা" : "নতুন পেমেন্ট মাধ্যম যুক্ত করুন"}
        description="প্রাপক নম্বর, অ্যাকাউন্ট হোল্ডার ও দাতাদের জন্য পেমেন্ট নির্দেশনা দিন।"
      >
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-bold text-[#202923]">
                পদ্ধতির ধরন (Code) <span className="text-[#B91C1C]">*</span>
              </label>
              <FilterDropdown
                value={selectedCode}
                onValueChange={(val) =>
                  setValue("code", val as AdminPaymentMethodCode, { shouldValidate: true })
                }
                options={[
                  { label: "bKash", value: "bkash" },
                  { label: "Nagad", value: "nagad" },
                  { label: "Rocket", value: "rocket" },
                  { label: "Bank Transfer", value: "bank_transfer" },
                ]}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-bold text-[#202923]">
                প্রদর্শিত নাম <span className="text-[#B91C1C]">*</span>
              </label>
              <input
                type="text"
                {...register("name")}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
              {errors.name ? (
                <p className="mt-1 text-xs font-semibold text-[#B91C1C]">{errors.name.message}</p>
              ) : null}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-bold text-[#202923]">
                পেমেন্টের ধরন <span className="text-[#B91C1C]">*</span>
              </label>
              <input
                type="text"
                placeholder="যেমন: Merchant / Personal / Current Account"
                {...register("paymentType")}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-bold text-[#202923]">
                পূর্ণ অ্যাকাউন্ট নম্বর <span className="text-[#B91C1C]">*</span>
              </label>
              <input
                type="text"
                {...register("accountNumber")}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 font-mono text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
              {errors.accountNumber ? (
                <p className="mt-1 text-xs font-semibold text-[#B91C1C]">
                  {errors.accountNumber.message}
                </p>
              ) : null}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-bold text-[#202923]">
              অ্যাকাউন্ট হোল্ডার নাম <span className="text-[#B91C1C]">*</span>
            </label>
            <input
              type="text"
              {...register("accountHolderName")}
              className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
            />
          </div>

          {selectedCode === "bank_transfer" ? (
            <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#078747]/25 bg-[#F8FAF8] p-4 sm:grid-cols-3">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#202923]">
                  ব্যাংকের নাম <span className="text-[#B91C1C]">*</span>
                </label>
                <input
                  type="text"
                  {...register("bankName")}
                  className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-white px-3 text-sm focus:border-[#078747] focus:outline-none"
                />
                {errors.bankName ? (
                  <p className="mt-1 text-xs font-semibold text-[#B91C1C]">
                    {errors.bankName.message}
                  </p>
                ) : null}
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#202923]">
                  শাখার নাম <span className="text-[#B91C1C]">*</span>
                </label>
                <input
                  type="text"
                  {...register("branchName")}
                  className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-white px-3 text-sm focus:border-[#078747] focus:outline-none"
                />
                {errors.branchName ? (
                  <p className="mt-1 text-xs font-semibold text-[#B91C1C]">
                    {errors.branchName.message}
                  </p>
                ) : null}
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#202923]">
                  Routing Number
                </label>
                <input
                  type="text"
                  {...register("routingNumber")}
                  className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-white px-3 font-mono text-sm focus:border-[#078747] focus:outline-none"
                />
              </div>
            </div>
          ) : null}

          <div>
            <label className="mb-1.5 block text-sm font-bold text-[#202923]">
              দাতাদের জন্য নির্দেশনা (Instructions) <span className="text-[#B91C1C]">*</span>
            </label>
            <textarea
              rows={3}
              {...register("instructions")}
              className="w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] p-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
            />
            {errors.instructions ? (
              <p className="mt-1 text-xs font-semibold text-[#B91C1C]">
                {errors.instructions.message}
              </p>
            ) : null}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-bold text-[#202923]">
                অতিরিক্ত নোট (ঐচ্ছিক)
              </label>
              <input
                type="text"
                {...register("additionalNotes")}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-bold text-[#202923]">
                Display Order
              </label>
              <input
                type="number"
                min={1}
                {...register("displayOrder", { valueAsNumber: true })}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <label className="flex items-center gap-2 rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3.5 py-2.5 text-sm font-semibold text-[#202923] cursor-pointer">
            <input type="checkbox" {...register("isActive")} className="h-4 w-4 accent-[#078747]" />
            <span>পাবলিক পেমেন্ট পেজে সক্রিয় রাখুন</span>
          </label>

          <div className="flex justify-end gap-2.5 border-t border-[#DCE5DF] pt-4">
            <Button type="button" variant="ghost" size="sm" onClick={() => setDrawerOpen(false)}>
              বাতিল
            </Button>
            <Button type="submit" variant="primary" size="md" disabled={isSubmitting}>
              সংরক্ষণ করুন
            </Button>
          </div>
        </form>
      </FormDrawer>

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
          pushToast({
            title: "পেমেন্ট মাধ্যম মুছে ফেলা হয়েছে",
            variant: "info",
          });
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}
