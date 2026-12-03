"use client";

import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  adminPaymentMethodSchema,
  type AdminPaymentMethodFormValues,
} from "@/app/dashboard/_validations/dashboard";
import type {
  AdminPaymentMethod,
  AdminPaymentMethodCode,
} from "@/app/dashboard/_types";
import {
  FilterDropdown,
  FormDrawer,
  FormField,
  dashboardInputClass,
  dashboardTextareaClass,
} from "@/app/dashboard/_components/shared";
import { Button } from "@/components/ui/Button";

interface PaymentMethodFormDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editingMethod: AdminPaymentMethod | null;
  nextOrder: number;
  onSubmitMethod: (values: AdminPaymentMethodFormValues) => Promise<void>;
}

export function PaymentMethodFormDrawer({
  open,
  onOpenChange,
  editingMethod,
  nextOrder,
  onSubmitMethod,
}: PaymentMethodFormDrawerProps) {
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
  });

  useEffect(() => {
    if (!open) return;
    reset(
      editingMethod
        ? {
            code: editingMethod.code,
            name: editingMethod.name,
            paymentType: editingMethod.paymentType,
            accountNumber: editingMethod.accountNumber,
            accountHolderName: editingMethod.accountHolderName,
            bankName: editingMethod.bankName ?? "",
            branchName: editingMethod.branchName ?? "",
            routingNumber: editingMethod.routingNumber ?? "",
            instructions: editingMethod.instructions,
            additionalNotes: editingMethod.additionalNotes ?? "",
            isActive: editingMethod.isActive,
            displayOrder: editingMethod.displayOrder,
          }
        : {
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
            displayOrder: nextOrder,
          },
    );
  }, [open, editingMethod, nextOrder, reset]);

  const selectedCode = useWatch({ control, name: "code" }) ?? "bkash";

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={editingMethod ? "পেমেন্ট মাধ্যম সম্পাদনা" : "নতুন পেমেন্ট মাধ্যম যুক্ত করুন"}
      description="প্রাপক নম্বর, অ্যাকাউন্ট হোল্ডার ও দাতাদের জন্য পেমেন্ট নির্দেশনা দিন।"
    >
      <form onSubmit={handleSubmit(onSubmitMethod)} noValidate className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField label="পদ্ধতির ধরন (Code)" required>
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
          </FormField>

          <FormField label="প্রদর্শিত নাম" required error={errors.name?.message}>
            <input
              type="text"
              {...register("name")}
              className={dashboardInputClass(Boolean(errors.name))}
            />
          </FormField>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField label="পেমেন্টের ধরন" required error={errors.paymentType?.message}>
            <input
              type="text"
              placeholder="Merchant / Personal / Current Account"
              {...register("paymentType")}
              className={dashboardInputClass(Boolean(errors.paymentType))}
            />
          </FormField>

          <FormField label="পূর্ণ অ্যাকাউন্ট নম্বর" required error={errors.accountNumber?.message}>
            <input
              type="text"
              {...register("accountNumber")}
              className={`${dashboardInputClass(Boolean(errors.accountNumber))} font-mono`}
            />
          </FormField>
        </div>

        <FormField
          label="অ্যাকাউন্ট হোল্ডার নাম"
          required
          error={errors.accountHolderName?.message}
        >
          <input
            type="text"
            {...register("accountHolderName")}
            className={dashboardInputClass(Boolean(errors.accountHolderName))}
          />
        </FormField>

        {selectedCode === "bank_transfer" ? (
          <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#078747]/25 bg-[#F8FAF8] p-4 sm:grid-cols-3">
            <FormField label="ব্যাংকের নাম" required error={errors.bankName?.message}>
              <input
                type="text"
                {...register("bankName")}
                className={dashboardInputClass(Boolean(errors.bankName))}
              />
            </FormField>
            <FormField label="শাখার নাম" required error={errors.branchName?.message}>
              <input
                type="text"
                {...register("branchName")}
                className={dashboardInputClass(Boolean(errors.branchName))}
              />
            </FormField>
            <FormField label="Routing Number">
              <input
                type="text"
                {...register("routingNumber")}
                className={`${dashboardInputClass()} font-mono`}
              />
            </FormField>
          </div>
        ) : null}

        <FormField
          label="দাতাদের জন্য নির্দেশনা"
          required
          error={errors.instructions?.message}
        >
          <textarea
            rows={3}
            {...register("instructions")}
            className={dashboardTextareaClass(Boolean(errors.instructions))}
          />
        </FormField>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField label="অতিরিক্ত নোট (ঐচ্ছিক)">
            <input type="text" {...register("additionalNotes")} className={dashboardInputClass()} />
          </FormField>
          <FormField label="Display Order">
            <input
              type="number"
              min={1}
              {...register("displayOrder", { valueAsNumber: true })}
              className={dashboardInputClass()}
            />
          </FormField>
        </div>

        <label className="flex items-center gap-2 rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3.5 py-2.5 text-sm font-semibold text-[#202923] cursor-pointer">
          <input type="checkbox" {...register("isActive")} className="h-4 w-4 accent-[#078747]" />
          <span>পাবলিক পেমেন্ট পেজে সক্রিয় রাখুন</span>
        </label>

        <div className="flex justify-end gap-2.5 border-t border-[#DCE5DF] pt-4">
          <Button type="button" variant="ghost" size="sm" onClick={() => onOpenChange(false)}>
            বাতিল
          </Button>
          <Button type="submit" variant="primary" size="md" disabled={isSubmitting}>
            সংরক্ষণ করুন
          </Button>
        </div>
      </form>
    </FormDrawer>
  );
}
