"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, RotateCcw, Save } from "lucide-react";
import {
  adminHeroSchema,
  type AdminHeroFormValues,
} from "@/app/dashboard/_validations/dashboard";
import { adminHeroService } from "@/app/dashboard/_services";
import { useDashboardDataStore, useDashboardUiStore } from "@/app/dashboard/_stores";
import {
  ConfirmDialog,
  FormField,
  ImageUploader,
  PageHeader,
  StatusBadge,
  dashboardInputClass,
  dashboardTextareaClass,
} from "@/app/dashboard/_components/shared";
import { HeroPreviewCard } from "@/app/dashboard/_components/features/hero/HeroPreviewCard";
import { Button } from "@/components/ui/Button";

export default function DashboardHeroPage() {
  const hero = useDashboardDataStore((s) => s.hero);
  const pushToast = useDashboardUiStore((s) => s.pushToast);
  const [discardDialogOpen, setDiscardDialogOpen] = useState(false);

  const {
    register,
    control,
    setValue,
    reset,
    handleSubmit,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<AdminHeroFormValues>({
    resolver: zodResolver(adminHeroSchema),
    mode: "onTouched",
    defaultValues: {
      headlineBn: hero.headlineBn,
      headlineEn: hero.headlineEn,
      subtitle: hero.subtitle,
      description: hero.description,
      imageUrl: hero.imageUrl,
      imageAlt: hero.imageAlt,
      founderName: hero.founderName,
      founderTitle: hero.founderTitle,
      founderOrganization: hero.founderOrganization,
      primaryButtonText: hero.primaryButtonText,
      primaryButtonUrl: hero.primaryButtonUrl,
      secondaryButtonText: hero.secondaryButtonText,
      secondaryButtonUrl: hero.secondaryButtonUrl,
      isActive: hero.isActive,
    },
  });

  const liveValues = useWatch({ control });

  const syncHeroToForm = (record: typeof hero) => {
    reset({
      headlineBn: record.headlineBn,
      headlineEn: record.headlineEn,
      subtitle: record.subtitle,
      description: record.description,
      imageUrl: record.imageUrl,
      imageAlt: record.imageAlt,
      founderName: record.founderName,
      founderTitle: record.founderTitle,
      founderOrganization: record.founderOrganization,
      primaryButtonText: record.primaryButtonText,
      primaryButtonUrl: record.primaryButtonUrl,
      secondaryButtonText: record.secondaryButtonText,
      secondaryButtonUrl: record.secondaryButtonUrl,
      isActive: record.isActive,
    });
  };

  const onSubmit = async (values: AdminHeroFormValues) => {
    const saved = await adminHeroService.updateHero(values);
    syncHeroToForm(saved);
    pushToast({
      title: "হিরো সেকশন আপডেট হয়েছে (Mock)",
      description: "হিরো কনটেন্ট পরিবর্তনগুলো ফ্রন্টএন্ড প্রিভিউ ও ডেমো স্টেটে সংরক্ষিত হয়েছে।",
      variant: "success",
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Hero Section Management"
        description="হোমপেজের প্রধান হিরো শিরোনাম, প্রতিষ্ঠাতা পরিচিতি, ছবি এবং কল-টু-অ্যাকশন বাটন নিয়ন্ত্রণ করুন।"
        badgeText="Single Hero Record"
        actions={
          <StatusBadge
            status={liveValues.isActive ? "ACTIVE" : "INACTIVE"}
            label={liveValues.isActive ? "হিরো সক্রিয়" : "নিষ্ক্রিয়"}
          />
        }
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-5 rounded-xl border border-[#DCE5DF] bg-white p-5 shadow-2xs sm:p-6 xl:col-span-7"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField label="বাংলা শিরোনাম (Bengali Heading)" required error={errors.headlineBn?.message}>
              <input type="text" {...register("headlineBn")} className={dashboardInputClass(Boolean(errors.headlineBn))} />
            </FormField>
            <FormField label="ইংরেজি শিরোনাম (English Heading)" required error={errors.headlineEn?.message}>
              <input type="text" {...register("headlineEn")} className={dashboardInputClass(Boolean(errors.headlineEn))} />
            </FormField>
          </div>

          <FormField label="উপ-শিরোনাম (Subtitle)" required error={errors.subtitle?.message}>
            <input type="text" {...register("subtitle")} className={dashboardInputClass(Boolean(errors.subtitle))} />
          </FormField>

          <FormField label="বিস্তারিত বিবরণ (Description)" required error={errors.description?.message}>
            <textarea rows={3} {...register("description")} className={dashboardTextareaClass(Boolean(errors.description))} />
          </FormField>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <FormField label="প্রতিষ্ঠাতার নাম">
              <input type="text" {...register("founderName")} className={dashboardInputClass()} />
            </FormField>
            <FormField label="পদবি">
              <input type="text" {...register("founderTitle")} className={dashboardInputClass()} />
            </FormField>
            <FormField label="প্রতিষ্ঠান সাবটাইটেল">
              <input type="text" {...register("founderOrganization")} className={dashboardInputClass()} />
            </FormField>
          </div>

          <ImageUploader
            label="হিরো পোর্ট্রেট / ব্যাকগ্রাউন্ড ছবি"
            value={liveValues.imageUrl ?? ""}
            onChange={(val) => setValue("imageUrl", val, { shouldDirty: true, shouldValidate: true })}
            error={errors.imageUrl?.message}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField label="Primary Button Text" required error={errors.primaryButtonText?.message}>
              <input type="text" {...register("primaryButtonText")} className={dashboardInputClass()} />
            </FormField>
            <FormField label="Primary Button URL" required error={errors.primaryButtonUrl?.message}>
              <input type="text" {...register("primaryButtonUrl")} className={dashboardInputClass()} />
            </FormField>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField label="Secondary Button Text (ঐচ্ছিক)">
              <input type="text" {...register("secondaryButtonText")} className={dashboardInputClass()} />
            </FormField>
            <FormField label="Secondary Button URL (ঐচ্ছিক)">
              <input type="text" {...register("secondaryButtonUrl")} className={dashboardInputClass()} />
            </FormField>
          </div>

          <label className="flex items-center gap-2.5 rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-4 py-3 text-sm font-semibold text-[#202923] cursor-pointer">
            <input type="checkbox" {...register("isActive")} className="h-4 w-4 accent-[#078747]" />
            <span>হিরো সেকশন পাবলিক হোমপেজে সক্রিয় রাখুন</span>
          </label>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#DCE5DF] pt-4">
            <Button
              type="button"
              variant="ghost"
              size="md"
              onClick={() => (isDirty ? setDiscardDialogOpen(true) : reset())}
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Cancel</span>
            </Button>
            <Button type="submit" variant="primary" size="md" disabled={isSubmitting}>
              {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Save className="h-4 w-4" aria-hidden="true" />}
              <span>Save Changes</span>
            </Button>
          </div>
        </form>

        <div className="xl:col-span-5">
          <HeroPreviewCard values={liveValues} isDirty={isDirty} />
        </div>
      </div>

      <ConfirmDialog
        open={discardDialogOpen}
        onOpenChange={setDiscardDialogOpen}
        title="অসংরক্ষিত পরিবর্তন বাতিল করবেন?"
        description="আপনি ফর্মে কিছু পরিবর্তন করেছেন যা এখনো সংরক্ষণ করা হয়নি। বাতিল করলে পরিবর্তনগুলো হারিয়ে যাবে।"
        confirmLabel="হ্যাঁ, পরিবর্তন বাতিল করুন"
        cancelLabel="সম্পাদনা চালিয়ে যান"
        variant="danger"
        onConfirm={() => {
          syncHeroToForm(hero);
          pushToast({ title: "অসংরক্ষিত পরিবর্তন বাতিল করা হয়েছে", variant: "info" });
        }}
      />
    </div>
  );
}
