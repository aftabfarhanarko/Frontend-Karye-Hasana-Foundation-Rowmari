"use client";

import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  adminActivitySchema,
  type AdminActivityFormValues,
} from "@/app/dashboard/_validations/dashboard";
import type { AdminActivity, AdminActivityStatus } from "@/app/dashboard/_types";
import {
  FilterDropdown,
  FormDrawer,
  FormField,
  ImagePreview,
  ImageUploader,
  StatusBadge,
  dashboardInputClass,
  dashboardTextareaClass,
} from "@/app/dashboard/_components/shared";
import { Button } from "@/components/ui/Button";

interface ActivityFormDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editingActivity: AdminActivity | null;
  nextOrder: number;
  onSubmitActivity: (values: AdminActivityFormValues) => Promise<void>;
}

export function ActivityFormDrawer({
  open,
  onOpenChange,
  editingActivity,
  nextOrder,
  onSubmitActivity,
}: ActivityFormDrawerProps) {
  const {
    register,
    control,
    setValue,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AdminActivityFormValues>({
    resolver: zodResolver(adminActivitySchema),
    mode: "onTouched",
  });

  useEffect(() => {
    if (!open) return;
    reset(
      editingActivity
        ? {
            titleBn: editingActivity.titleBn,
            titleEn: editingActivity.titleEn ?? "",
            shortDescription: editingActivity.shortDescription,
            fullDescription: editingActivity.fullDescription,
            coverImageUrl: editingActivity.coverImageUrl,
            galleryImagesText: editingActivity.galleryImages.join(", "),
            startDate: editingActivity.startDate,
            endDate: editingActivity.endDate ?? "",
            location: editingActivity.location ?? "",
            activityStatus: editingActivity.activityStatus,
            isPublished: editingActivity.isPublished,
            displayOrder: editingActivity.displayOrder,
          }
        : {
            titleBn: "",
            titleEn: "",
            shortDescription: "",
            fullDescription: "",
            coverImageUrl: "/images/hero-foundation.jpg",
            galleryImagesText: "",
            startDate: "2026-12-10",
            endDate: "",
            location: "",
            activityStatus: "ONGOING",
            isPublished: true,
            displayOrder: nextOrder,
          },
    );
  }, [open, editingActivity, nextOrder, reset]);

  const coverImageValue = useWatch({ control, name: "coverImageUrl" }) ?? "";
  const statusSelectValue = useWatch({ control, name: "activityStatus" }) ?? "ONGOING";

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={editingActivity ? "কার্যক্রম সম্পাদনা" : "নতুন কার্যক্রম যুক্ত করুন"}
      description="তারিখ, অবস্থান, ছবির গ্যালারি এবং প্রকাশনা অবস্থা নির্ধারণ করুন।"
    >
      <form onSubmit={handleSubmit(onSubmitActivity)} noValidate className="space-y-4">
        <FormField label="বাংলা শিরোনাম" required error={errors.titleBn?.message}>
          <input
            type="text"
            {...register("titleBn")}
            className={dashboardInputClass(Boolean(errors.titleBn))}
          />
        </FormField>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField label="English Title (ঐচ্ছিক)">
            <input type="text" {...register("titleEn")} className={dashboardInputClass()} />
          </FormField>

          <FormField label="কার্যক্রমের অবস্থা" required>
            <FilterDropdown
              value={statusSelectValue}
              onValueChange={(val) =>
                setValue("activityStatus", val as AdminActivityStatus, { shouldValidate: true })
              }
              options={[
                { label: "ONGOING", value: "ONGOING" },
                { label: "UPCOMING", value: "UPCOMING" },
                { label: "COMPLETED", value: "COMPLETED" },
                { label: "ARCHIVED", value: "ARCHIVED" },
              ]}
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

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <FormField label="শুরুর তারিখ" required error={errors.startDate?.message}>
            <input
              type="date"
              {...register("startDate")}
              className={dashboardInputClass(Boolean(errors.startDate))}
            />
          </FormField>
          <FormField label="সমাপ্তির তারিখ (ঐচ্ছিক)" error={errors.endDate?.message}>
            <input
              type="date"
              {...register("endDate")}
              className={dashboardInputClass(Boolean(errors.endDate))}
            />
          </FormField>
          <FormField label="অবস্থান (Location)">
            <input type="text" {...register("location")} className={dashboardInputClass()} />
          </FormField>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField label="গ্যালারি ছবির URL (কমা দিয়ে পৃথক)">
            <input type="text" {...register("galleryImagesText")} className={dashboardInputClass()} />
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
          <input type="checkbox" {...register("isPublished")} className="h-4 w-4 accent-[#078747]" />
          <span>Published (পাবলিক ওয়েবসাইটে দৃশ্যমান)</span>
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

export function ActivityPreviewDrawer({
  activity,
  onClose,
}: {
  activity: AdminActivity | null;
  onClose: () => void;
}) {
  return (
    <FormDrawer
      open={Boolean(activity)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      title={activity?.titleBn ?? ""}
      description={activity?.location}
    >
      {activity ? (
        <div className="space-y-4">
          <ImagePreview src={activity.coverImageUrl} alt={activity.titleBn} />
          <div className="flex flex-wrap gap-2">
            <StatusBadge status={activity.activityStatus} />
            <StatusBadge status={activity.isPublished ? "PUBLISHED" : "DRAFT"} />
          </div>
          <p className="text-sm font-semibold text-[#202923]">{activity.shortDescription}</p>
          <p className="text-sm leading-relaxed text-[#68746C]">{activity.fullDescription}</p>
        </div>
      ) : null}
    </FormDrawer>
  );
}
