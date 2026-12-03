"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, Loader2, RotateCcw, Save } from "lucide-react";
import {
  adminHeroSchema,
  type AdminHeroFormValues,
} from "@/app/dashboard/_validations/dashboard";
import { adminHeroService } from "@/app/dashboard/_services/hero.service";
import { useDashboardDataStore } from "@/app/dashboard/_stores/dashboard-data.store";
import { useDashboardUiStore } from "@/app/dashboard/_stores/dashboard-ui.store";
import { PageHeader } from "@/app/dashboard/_components/shared/PageHeader";
import { ImageUploader } from "@/app/dashboard/_components/shared/ImageUploader";
import { ConfirmDialog } from "@/app/dashboard/_components/shared/ConfirmDialog";
import { StatusBadge } from "@/app/dashboard/_components/shared/StatusBadge";
import { SafeImage } from "@/components/ui/SafeImage";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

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

  const onSubmit = async (values: AdminHeroFormValues) => {
    const saved = await adminHeroService.updateHero(values);
    reset({
      headlineBn: saved.headlineBn,
      headlineEn: saved.headlineEn,
      subtitle: saved.subtitle,
      description: saved.description,
      imageUrl: saved.imageUrl,
      imageAlt: saved.imageAlt,
      founderName: saved.founderName,
      founderTitle: saved.founderTitle,
      founderOrganization: saved.founderOrganization,
      primaryButtonText: saved.primaryButtonText,
      primaryButtonUrl: saved.primaryButtonUrl,
      secondaryButtonText: saved.secondaryButtonText,
      secondaryButtonUrl: saved.secondaryButtonUrl,
      isActive: saved.isActive,
    });
    pushToast({
      title: "হিরো সেকশন আপডেট হয়েছে (Mock)",
      description: "হিরো কনটেন্ট পরিবর্তনগুলো ফ্রন্টএন্ড প্রিভিউ ও ডেমো স্টেটে সংরক্ষিত হয়েছে।",
      variant: "success",
    });
  };

  const handleRequestCancel = () => {
    if (isDirty) {
      setDiscardDialogOpen(true);
    } else {
      reset();
    }
  };

  const handleConfirmDiscard = () => {
    reset({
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
    });
    pushToast({
      title: "অসংরক্ষিত পরিবর্তন বাতিল করা হয়েছে",
      variant: "info",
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
        {/* Form Column */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-5 rounded-xl border border-[#DCE5DF] bg-white p-5 shadow-2xs sm:p-6 xl:col-span-7"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-bold text-[#202923]">
                বাংলা শিরোনাম (Bengali Heading) <span className="text-[#B91C1C]">*</span>
              </label>
              <input
                type="text"
                {...register("headlineBn")}
                className={cn(
                  "h-10 w-full rounded-lg border bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none",
                  errors.headlineBn ? "border-[#B91C1C]" : "border-[#DCE5DF]",
                )}
              />
              {errors.headlineBn ? (
                <p className="mt-1 text-xs font-semibold text-[#B91C1C]">
                  {errors.headlineBn.message}
                </p>
              ) : null}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-bold text-[#202923]">
                ইংরেজি শিরোনাম (English Heading) <span className="text-[#B91C1C]">*</span>
              </label>
              <input
                type="text"
                {...register("headlineEn")}
                className={cn(
                  "h-10 w-full rounded-lg border bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none",
                  errors.headlineEn ? "border-[#B91C1C]" : "border-[#DCE5DF]",
                )}
              />
              {errors.headlineEn ? (
                <p className="mt-1 text-xs font-semibold text-[#B91C1C]">
                  {errors.headlineEn.message}
                </p>
              ) : null}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-bold text-[#202923]">
              উপ-শিরোনাম (Subtitle) <span className="text-[#B91C1C]">*</span>
            </label>
            <input
              type="text"
              {...register("subtitle")}
              className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
            />
            {errors.subtitle ? (
              <p className="mt-1 text-xs font-semibold text-[#B91C1C]">
                {errors.subtitle.message}
              </p>
            ) : null}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-bold text-[#202923]">
              বিস্তারিত বিবরণ (Description) <span className="text-[#B91C1C]">*</span>
            </label>
            <textarea
              rows={3}
              {...register("description")}
              className="w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] p-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
            />
            {errors.description ? (
              <p className="mt-1 text-xs font-semibold text-[#B91C1C]">
                {errors.description.message}
              </p>
            ) : null}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#202923]">
                প্রতিষ্ঠাতার নাম
              </label>
              <input
                type="text"
                {...register("founderName")}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#202923]">
                পদবি
              </label>
              <input
                type="text"
                {...register("founderTitle")}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#202923]">
                প্রতিষ্ঠান সাবটাইটেল
              </label>
              <input
                type="text"
                {...register("founderOrganization")}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <ImageUploader
            label="হিরো পোর্ট্রেট / ব্যাকগ্রাউন্ড ছবি"
            value={liveValues.imageUrl ?? ""}
            onChange={(val) => setValue("imageUrl", val, { shouldDirty: true, shouldValidate: true })}
            error={errors.imageUrl?.message}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#202923]">
                Primary Button Text <span className="text-[#B91C1C]">*</span>
              </label>
              <input
                type="text"
                {...register("primaryButtonText")}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#202923]">
                Primary Button URL <span className="text-[#B91C1C]">*</span>
              </label>
              <input
                type="text"
                {...register("primaryButtonUrl")}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#202923]">
                Secondary Button Text (ঐচ্ছিক)
              </label>
              <input
                type="text"
                {...register("secondaryButtonText")}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#202923]">
                Secondary Button URL (ঐচ্ছিক)
              </label>
              <input
                type="text"
                {...register("secondaryButtonUrl")}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <label className="flex items-center gap-2.5 rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-4 py-3 text-sm font-semibold text-[#202923] cursor-pointer">
            <input
              type="checkbox"
              {...register("isActive")}
              className="h-4 w-4 accent-[#078747]"
            />
            <span>হিরো সেকশন পাবলিক হোমপেজে সক্রিয় রাখুন</span>
          </label>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#DCE5DF] pt-4">
            <Button
              type="button"
              variant="ghost"
              size="md"
              onClick={handleRequestCancel}
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Cancel</span>
            </Button>
            <Button type="submit" variant="primary" size="md" disabled={isSubmitting}>
              {isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Save className="h-4 w-4" aria-hidden="true" />
              )}
              <span>Save Changes</span>
            </Button>
          </div>
        </form>

        {/* Live Frontend-Style Hero Preview */}
        <div className="space-y-4 xl:col-span-5">
          <div className="rounded-xl border border-[#DCE5DF] bg-white p-5 shadow-2xs">
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#202923]">
                <Eye className="h-4 w-4 text-[#078747]" aria-hidden="true" />
                <span>Live Frontend Hero Preview</span>
              </div>
              {isDirty ? (
                <span className="rounded bg-[#FBF1D4] px-2 py-0.5 text-[11px] font-bold text-[#7A5400]">
                  অসংরক্ষিত পরিবর্তন
                </span>
              ) : null}
            </div>

            {liveValues.isActive ? (
              <div className="relative overflow-hidden rounded-xl border border-[#DCE5DF] bg-gradient-to-r from-[#044F2E] via-[#066B3B] to-[#087E45] text-white shadow-md">
                <div className="pointer-events-none absolute inset-y-0 right-0 w-[45%]">
                  <div className="relative h-full w-full [mask-image:linear-gradient(to_right,transparent_0%,black_25%)]">
                    <SafeImage
                      src={liveValues.imageUrl || "/images/founder-portrait.jpg"}
                      alt={liveValues.imageAlt || "Hero preview"}
                      fill
                      sizes="320px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                <div className="relative z-10 flex min-h-[290px] flex-col justify-between p-5">
                  <div className="max-w-[62%]">
                    <p className="text-[11px] font-semibold text-white/80">
                      {liveValues.subtitle}
                    </p>
                    <h3 className="mt-1 text-lg font-extrabold leading-snug text-white">
                      {liveValues.headlineBn}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-white/95">
                      {liveValues.description}
                    </p>
                    <div className="my-3 h-px w-full max-w-[200px] bg-white/30" />
                    <p className="text-sm font-bold text-white">{liveValues.founderName}</p>
                    <p className="text-xs text-white/90">{liveValues.founderTitle}</p>
                    <p className="text-xs text-white/80">{liveValues.founderOrganization}</p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="inline-flex h-9 items-center rounded-lg border border-white/25 bg-[#078747] px-4 text-xs font-bold text-white">
                      {liveValues.primaryButtonText || "আরও জানুন"}
                    </span>
                    {liveValues.secondaryButtonText ? (
                      <span className="inline-flex h-9 items-center rounded-lg bg-white/15 px-3 text-xs font-semibold text-white">
                        {liveValues.secondaryButtonText}
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-[#DCE5DF] bg-[#F8FAF8] p-8 text-center text-sm text-[#68746C]">
                হিরো সেকশনটি বর্তমানে নিষ্ক্রিয় (Inactive) অবস্থায় আছে।
              </div>
            )}

            <p className="mt-3 text-xs text-[#68746C]">
              English Heading:{" "}
              <span className="font-semibold text-[#202923]">{liveValues.headlineEn}</span>
            </p>
          </div>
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
        onConfirm={handleConfirmDiscard}
      />
    </div>
  );
}
