"use client";

import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  adminAdvisorSchema,
  type AdminAdvisorFormValues,
} from "@/app/dashboard/_validations/dashboard";
import type { AdminAdvisor } from "@/app/dashboard/_types";
import {
  FormDrawer,
  FormField,
  ImageUploader,
  StatusBadge,
  dashboardInputClass,
  dashboardTextareaClass,
} from "@/app/dashboard/_components/shared";
import { SafeImage } from "@/components/ui/SafeImage";
import { Button } from "@/components/ui/Button";

interface AdvisorFormDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editingAdvisor: AdminAdvisor | null;
  nextOrder: number;
  onSubmitAdvisor: (values: AdminAdvisorFormValues) => Promise<void>;
}

export function AdvisorFormDrawer({
  open,
  onOpenChange,
  editingAdvisor,
  nextOrder,
  onSubmitAdvisor,
}: AdvisorFormDrawerProps) {
  const {
    register,
    control,
    setValue,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AdminAdvisorFormValues>({
    resolver: zodResolver(adminAdvisorSchema),
    mode: "onTouched",
  });

  useEffect(() => {
    if (!open) return;
    reset(
      editingAdvisor
        ? {
            fullName: editingAdvisor.fullName,
            designation: editingAdvisor.designation,
            profileImageUrl: editingAdvisor.profileImageUrl,
            shortBiography: editingAdvisor.shortBiography,
            detailedBiography: editingAdvisor.detailedBiography,
            contactInfo: editingAdvisor.contactInfo ?? "",
            isActive: editingAdvisor.isActive,
            isPublished: editingAdvisor.isPublished,
            isFeatured: editingAdvisor.isFeatured,
            displayOrder: editingAdvisor.displayOrder,
          }
        : {
            fullName: "",
            designation: "",
            profileImageUrl: "/images/hero-foundation.jpg",
            shortBiography: "",
            detailedBiography: "",
            contactInfo: "",
            isActive: true,
            isPublished: true,
            isFeatured: false,
            displayOrder: nextOrder,
          },
    );
  }, [open, editingAdvisor, nextOrder, reset]);

  const profileImageValue = useWatch({ control, name: "profileImageUrl" }) ?? "";

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={editingAdvisor ? "উপদেষ্টা তথ্য সম্পাদনা" : "নতুন উপদেষ্টা যুক্ত করুন"}
      description="নাম, পদবি, জীবনী ও হোমপেজ ফিচার্ড অবস্থান নির্ধারণ করুন।"
    >
      <form onSubmit={handleSubmit(onSubmitAdvisor)} noValidate className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField label="পূর্ণ নাম" required error={errors.fullName?.message}>
            <input
              type="text"
              {...register("fullName")}
              className={dashboardInputClass(Boolean(errors.fullName))}
            />
          </FormField>
          <FormField
            label="পদবি (Designation)"
            required
            error={errors.designation?.message}
          >
            <input
              type="text"
              {...register("designation")}
              className={dashboardInputClass(Boolean(errors.designation))}
            />
          </FormField>
        </div>

        <ImageUploader
          label="প্রোফাইল ছবি"
          value={profileImageValue}
          onChange={(val) => setValue("profileImageUrl", val, { shouldValidate: true })}
          error={errors.profileImageUrl?.message}
        />

        <FormField label="সংক্ষিপ্ত পরিচিতি" required error={errors.shortBiography?.message}>
          <textarea
            rows={2}
            {...register("shortBiography")}
            className={dashboardTextareaClass(Boolean(errors.shortBiography))}
          />
        </FormField>

        <FormField label="বিস্তারিত পরিচিতি" required error={errors.detailedBiography?.message}>
          <textarea
            rows={4}
            {...register("detailedBiography")}
            className={dashboardTextareaClass(Boolean(errors.detailedBiography))}
          />
        </FormField>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField label="যোগাযোগ তথ্য (ঐচ্ছিক)">
            <input type="text" {...register("contactInfo")} className={dashboardInputClass()} />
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

        <div className="grid grid-cols-1 gap-2.5 rounded-xl border border-[#DCE5DF] bg-[#F8FAF8] p-4 sm:grid-cols-3">
          <label className="flex items-center gap-2 text-sm font-semibold text-[#202923] cursor-pointer">
            <input type="checkbox" {...register("isActive")} className="h-4 w-4 accent-[#078747]" />
            <span>Active</span>
          </label>
          <label className="flex items-center gap-2 text-sm font-semibold text-[#202923] cursor-pointer">
            <input type="checkbox" {...register("isPublished")} className="h-4 w-4 accent-[#078747]" />
            <span>Published</span>
          </label>
          <label className="flex items-center gap-2 text-sm font-semibold text-[#202923] cursor-pointer">
            <input type="checkbox" {...register("isFeatured")} className="h-4 w-4 accent-[#078747]" />
            <span>Featured (সর্বোচ্চ ৪)</span>
          </label>
        </div>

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

export function AdvisorPreviewDrawer({
  advisor,
  onClose,
}: {
  advisor: AdminAdvisor | null;
  onClose: () => void;
}) {
  return (
    <FormDrawer
      open={Boolean(advisor)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      title={advisor?.fullName ?? ""}
      description={advisor?.designation}
    >
      {advisor ? (
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="relative h-20 w-20 overflow-hidden rounded-full border-2 border-[#078747]/30">
              <SafeImage
                src={advisor.profileImageUrl}
                alt={advisor.fullName}
                fill
                sizes="80px"
                className="object-cover"
              />
            </div>
            <div className="space-y-1.5">
              <StatusBadge status={advisor.isActive ? "ACTIVE" : "INACTIVE"} />
              {advisor.contactInfo ? (
                <p className="text-xs text-[#68746C]">{advisor.contactInfo}</p>
              ) : null}
            </div>
          </div>
          <p className="text-sm font-semibold text-[#202923]">{advisor.shortBiography}</p>
          <p className="text-sm leading-relaxed text-[#68746C]">{advisor.detailedBiography}</p>
        </div>
      ) : null}
    </FormDrawer>
  );
}
