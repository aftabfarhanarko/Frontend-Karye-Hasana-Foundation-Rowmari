"use client";

import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  adminDonationFundSchema,
  type AdminDonationFundFormValues,
} from "@/app/dashboard/_validations/dashboard";
import type { AdminDonationFund } from "@/app/dashboard/_types";
import {
  FormDrawer,
  FormField,
  ImageUploader,
  dashboardInputClass,
  dashboardTextareaClass,
} from "@/app/dashboard/_components/shared";
import { Button } from "@/components/ui/Button";

interface DonationFundFormDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editingFund: AdminDonationFund | null;
  nextOrder: number;
  onSubmitFund: (values: AdminDonationFundFormValues) => Promise<void>;
}

export function DonationFundFormDrawer({
  open,
  onOpenChange,
  editingFund,
  nextOrder,
  onSubmitFund,
}: DonationFundFormDrawerProps) {
  const {
    register,
    control,
    setValue,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AdminDonationFundFormValues>({
    resolver: zodResolver(adminDonationFundSchema),
    mode: "onTouched",
  });

  useEffect(() => {
    if (!open) return;
    reset(
      editingFund
        ? {
            nameBn: editingFund.nameBn,
            nameEn: editingFund.nameEn ?? "",
            slug: editingFund.slug,
            shortDescription: editingFund.shortDescription,
            fullDescription: editingFund.fullDescription,
            coverImageUrl: editingFund.coverImageUrl,
            donationTarget: editingFund.donationTarget ? String(editingFund.donationTarget) : "",
            isActive: editingFund.isActive,
            isPublished: editingFund.isPublished,
            isDonationEnabled: editingFund.isDonationEnabled,
            isFeatured: editingFund.isFeatured,
            displayOrder: editingFund.displayOrder,
          }
        : {
            nameBn: "",
            nameEn: "",
            slug: "",
            shortDescription: "",
            fullDescription: "",
            coverImageUrl: "/images/story-growth-fund.jpg",
            donationTarget: "",
            isActive: true,
            isPublished: true,
            isDonationEnabled: true,
            isFeatured: false,
            displayOrder: nextOrder,
          },
    );
  }, [open, editingFund, nextOrder, reset]);

  const coverImageValue = useWatch({ control, name: "coverImageUrl" }) ?? "";

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={editingFund ? "তহবিল সম্পাদনা করুন" : "নতুন অনুদান তহবিল যুক্ত করুন"}
      description="বাংলা ও ইংরেজি তথ্য, লক্ষ্যমাত্রা এবং হোমপেজ ফিচার্ড অবস্থা নির্ধারণ করুন।"
    >
      <form onSubmit={handleSubmit(onSubmitFund)} noValidate className="space-y-4">
        <FormField label="তহবিলের বাংলা নাম" required error={errors.nameBn?.message}>
          <input
            type="text"
            {...register("nameBn")}
            className={dashboardInputClass(Boolean(errors.nameBn))}
          />
        </FormField>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField label="English Name (ঐচ্ছিক)">
            <input type="text" {...register("nameEn")} className={dashboardInputClass()} />
          </FormField>

          <FormField label="URL Slug" required error={errors.slug?.message}>
            <input
              type="text"
              placeholder="clean-water-fund"
              {...register("slug")}
              className={`${dashboardInputClass(Boolean(errors.slug))} font-mono`}
            />
          </FormField>
        </div>

        <FormField label="সংক্ষিপ্ত বিবরণ" required error={errors.shortDescription?.message}>
          <textarea
            rows={2}
            {...register("shortDescription")}
            className={dashboardTextareaClass(Boolean(errors.shortDescription))}
          />
        </FormField>

        <FormField label="বিস্তারিত বিবরণ" required error={errors.fullDescription?.message}>
          <textarea
            rows={4}
            {...register("fullDescription")}
            className={dashboardTextareaClass(Boolean(errors.fullDescription))}
          />
        </FormField>

        <ImageUploader
          label="কভার ছবি"
          value={coverImageValue}
          onChange={(val) => setValue("coverImageUrl", val, { shouldValidate: true })}
          error={errors.coverImageUrl?.message}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            label="অনুদান লক্ষ্যমাত্রা (টাকা, ঐচ্ছিক)"
            error={errors.donationTarget?.message}
          >
            <input
              type="text"
              inputMode="numeric"
              placeholder="যেমন: 500000"
              {...register("donationTarget")}
              className={dashboardInputClass(Boolean(errors.donationTarget))}
            />
          </FormField>

          <FormField label="Display Order" required>
            <input
              type="number"
              min={1}
              {...register("displayOrder", { valueAsNumber: true })}
              className={dashboardInputClass()}
            />
          </FormField>
        </div>

        <div className="grid grid-cols-1 gap-2.5 rounded-xl border border-[#DCE5DF] bg-[#F8FAF8] p-4 sm:grid-cols-2">
          <label className="flex items-center gap-2 text-sm font-semibold text-[#202923] cursor-pointer">
            <input type="checkbox" {...register("isActive")} className="h-4 w-4 accent-[#078747]" />
            <span>Active</span>
          </label>
          <label className="flex items-center gap-2 text-sm font-semibold text-[#202923] cursor-pointer">
            <input type="checkbox" {...register("isPublished")} className="h-4 w-4 accent-[#078747]" />
            <span>Published</span>
          </label>
          <label className="flex items-center gap-2 text-sm font-semibold text-[#202923] cursor-pointer">
            <input
              type="checkbox"
              {...register("isDonationEnabled")}
              className="h-4 w-4 accent-[#078747]"
            />
            <span>Donation Enabled</span>
          </label>
          <label className="flex items-center gap-2 text-sm font-semibold text-[#202923] cursor-pointer">
            <input type="checkbox" {...register("isFeatured")} className="h-4 w-4 accent-[#078747]" />
            <span>Featured on Homepage (সর্বোচ্চ ৪টি)</span>
          </label>
        </div>

        <div className="flex justify-end gap-2.5 border-t border-[#DCE5DF] pt-4">
          <Button type="button" variant="ghost" size="sm" onClick={() => onOpenChange(false)}>
            বাতিল
          </Button>
          <Button type="submit" variant="primary" size="md" disabled={isSubmitting}>
            {editingFund ? "আপডেট সংরক্ষণ করুন" : "তহবিল তৈরি করুন"}
          </Button>
        </div>
      </form>
    </FormDrawer>
  );
}
