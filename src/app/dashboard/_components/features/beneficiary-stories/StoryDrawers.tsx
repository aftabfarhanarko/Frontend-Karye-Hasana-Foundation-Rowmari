"use client";

import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  adminBeneficiaryStorySchema,
  type AdminBeneficiaryStoryFormValues,
} from "@/app/dashboard/_validations/dashboard";
import type { AdminBeneficiaryStory } from "@/app/dashboard/_types";
import {
  FormDrawer,
  FormField,
  ImagePreview,
  ImageUploader,
  StatusBadge,
  dashboardInputClass,
  dashboardTextareaClass,
} from "@/app/dashboard/_components/shared";
import { Button } from "@/components/ui/Button";

interface StoryFormDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editingStory: AdminBeneficiaryStory | null;
  nextOrder: number;
  onSubmitStory: (values: AdminBeneficiaryStoryFormValues) => Promise<void>;
}

export function StoryFormDrawer({
  open,
  onOpenChange,
  editingStory,
  nextOrder,
  onSubmitStory,
}: StoryFormDrawerProps) {
  const {
    register,
    control,
    setValue,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AdminBeneficiaryStoryFormValues>({
    resolver: zodResolver(adminBeneficiaryStorySchema),
    mode: "onTouched",
  });

  useEffect(() => {
    if (!open) return;
    reset(
      editingStory
        ? {
            titleBn: editingStory.titleBn,
            titleEn: editingStory.titleEn ?? "",
            beneficiaryName: editingStory.beneficiaryName ?? "",
            shortDescription: editingStory.shortDescription,
            fullDescription: editingStory.fullDescription,
            coverImageUrl: editingStory.coverImageUrl,
            additionalImagesText: editingStory.additionalImages.join(", "),
            assistanceInfo: editingStory.assistanceInfo,
            isPublished: editingStory.isPublished,
            isFeatured: editingStory.isFeatured,
            displayOrder: editingStory.displayOrder,
            consentConfirmed: editingStory.consentConfirmed,
          }
        : {
            titleBn: "",
            titleEn: "",
            beneficiaryName: "",
            shortDescription: "",
            fullDescription: "",
            coverImageUrl: "/images/about-community.jpg",
            additionalImagesText: "",
            assistanceInfo: "",
            isPublished: true,
            isFeatured: false,
            displayOrder: nextOrder,
            consentConfirmed: false,
          },
    );
  }, [open, editingStory, nextOrder, reset]);

  const coverImageValue = useWatch({ control, name: "coverImageUrl" }) ?? "";

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={editingStory ? "গল্প সম্পাদনা করুন" : "নতুন উপকারভোগী গল্প যুক্ত করুন"}
      description="উপকারভোগীর সম্মতি নিশ্চিত করে মানবিক পরিবর্তনের বিবরণ দিন।"
    >
      <form onSubmit={handleSubmit(onSubmitStory)} noValidate className="space-y-4">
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
          <FormField label="উপকারভোগীর নাম (গোপনীয়তার জন্য ঐচ্ছিক)">
            <input type="text" {...register("beneficiaryName")} className={dashboardInputClass()} />
          </FormField>
        </div>

        <FormField label="সহায়তার তথ্য" required error={errors.assistanceInfo?.message}>
          <input
            type="text"
            placeholder="যেমন: ৳ ১৮,৫০০ (সেলাই মেশিন ও সুদমুক্ত পুঁজি)"
            {...register("assistanceInfo")}
            className={dashboardInputClass(Boolean(errors.assistanceInfo))}
          />
        </FormField>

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
          label="প্রধান কভার ছবি"
          value={coverImageValue}
          onChange={(val) => setValue("coverImageUrl", val, { shouldValidate: true })}
          error={errors.coverImageUrl?.message}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField label="অতিরিক্ত ছবির URL (কমা দিয়ে পৃথক, ঐচ্ছিক)">
            <input
              type="text"
              placeholder="/images/story-growth-fund.jpg"
              {...register("additionalImagesText")}
              className={dashboardInputClass()}
            />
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

        <div className="space-y-2.5 rounded-xl border border-[#DCE5DF] bg-[#F8FAF8] p-4">
          <label className="flex items-center gap-2 text-sm font-semibold text-[#202923] cursor-pointer">
            <input type="checkbox" {...register("isPublished")} className="h-4 w-4 accent-[#078747]" />
            <span>Published (ওয়েবসাইটে প্রদর্শিত হবে)</span>
          </label>
          <label className="flex items-center gap-2 text-sm font-semibold text-[#202923] cursor-pointer">
            <input type="checkbox" {...register("isFeatured")} className="h-4 w-4 accent-[#078747]" />
            <span>Homepage Featured (সর্বোচ্চ ৪টি)</span>
          </label>
          <label className="flex items-start gap-2 pt-1 text-sm font-bold text-[#078747] cursor-pointer">
            <input
              type="checkbox"
              {...register("consentConfirmed")}
              className="mt-0.5 h-4 w-4 accent-[#078747]"
            />
            <span>উপকারভোগী বা তাঁর পরিবারের লিখিত/মৌখিক সম্মতি নিশ্চিত করা হয়েছে *</span>
          </label>
          {errors.consentConfirmed ? (
            <p className="text-xs font-semibold text-[#B91C1C]">
              {errors.consentConfirmed.message}
            </p>
          ) : null}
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

export function StoryPreviewDrawer({
  story,
  onClose,
}: {
  story: AdminBeneficiaryStory | null;
  onClose: () => void;
}) {
  return (
    <FormDrawer
      open={Boolean(story)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      title={story?.titleBn ?? ""}
      description={story?.assistanceInfo}
    >
      {story ? (
        <div className="space-y-4">
          <ImagePreview src={story.coverImageUrl} alt={story.titleBn} />
          <div className="flex flex-wrap gap-2">
            <StatusBadge status={story.isPublished ? "PUBLISHED" : "DRAFT"} />
            {story.isFeatured ? <StatusBadge status="FEATURED" /> : null}
          </div>
          <p className="text-sm font-semibold text-[#202923]">{story.shortDescription}</p>
          <p className="text-sm leading-relaxed text-[#68746C]">{story.fullDescription}</p>
        </div>
      ) : null}
    </FormDrawer>
  );
}
