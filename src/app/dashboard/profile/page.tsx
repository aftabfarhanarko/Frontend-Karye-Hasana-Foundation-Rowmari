"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Phone, Save, ShieldCheck, UserCheck } from "lucide-react";
import {
  adminProfileSchema,
  type AdminProfileFormValues,
} from "@/app/dashboard/_validations/dashboard";
import { useDashboardDataStore } from "@/app/dashboard/_stores/dashboard-data.store";
import { useDashboardUiStore } from "@/app/dashboard/_stores/dashboard-ui.store";
import { formatBengaliDate } from "@/lib/utils/format";
import { PageHeader } from "@/app/dashboard/_components/shared/PageHeader";
import { StatusBadge } from "@/app/dashboard/_components/shared/StatusBadge";
import { ImageUploader } from "@/app/dashboard/_components/shared/ImageUploader";
import { SafeImage } from "@/components/ui/SafeImage";
import { Button } from "@/components/ui/Button";

export default function DashboardAdminProfilePage() {
  const profile = useDashboardDataStore((s) => s.profile);
  const updateProfile = useDashboardDataStore((s) => s.updateProfile);
  const pushToast = useDashboardUiStore((s) => s.pushToast);

  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AdminProfileFormValues>({
    resolver: zodResolver(adminProfileSchema),
    mode: "onTouched",
    defaultValues: {
      fullName: profile.fullName,
      fullNameBn: profile.fullNameBn,
      email: profile.email,
      phone: profile.phone,
      avatarUrl: profile.avatarUrl,
      organizationName: profile.organizationName,
    },
  });

  const avatarValue = useWatch({ control, name: "avatarUrl" });
  const liveNameBn = useWatch({ control, name: "fullNameBn" });
  const liveEmail = useWatch({ control, name: "email" });

  const onSubmit = (values: AdminProfileFormValues) => {
    updateProfile({
      ...profile,
      ...values,
    });
    pushToast({
      title: "অ্যাডমিন প্রোফাইল আপডেট হয়েছে (Mock)",
      description: "পরিবর্তনগুলো শুধুমাত্র বর্তমান ডেমো সেশনে প্রতিফলিত হয়েছে।",
      variant: "success",
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Admin Profile"
        description="একক সুপার অ্যাডমিন অ্যাকাউন্ট তথ্য ও প্রোফাইল বিবরণ ব্যবস্থাপনা।"
        badgeText="Single SUPER_ADMIN Account"
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Account Overview Card */}
        <div className="space-y-5 lg:col-span-4">
          <div className="rounded-xl border border-[#DCE5DF] bg-white p-6 shadow-2xs">
            <div className="flex flex-col items-center text-center">
              <div className="relative h-24 w-24 overflow-hidden rounded-full border-2 border-[#078747]/35 bg-[#F8FAF8]">
                <SafeImage
                  src={avatarValue || profile.avatarUrl}
                  alt={profile.fullName}
                  fill
                  sizes="96px"
                  className="object-cover object-top"
                />
              </div>
              <h2 className="mt-4 text-lg font-extrabold text-[#202923]">
                {liveNameBn || profile.fullNameBn}
              </h2>
              <p className="text-xs font-semibold text-[#68746C]">{profile.fullName}</p>
              <div className="mt-2.5 flex items-center gap-2">
                <StatusBadge status="ACTIVE" label={profile.role} />
                <StatusBadge status={profile.accountStatus} />
              </div>
            </div>

            <div className="mt-6 space-y-3 border-t border-[#F0F4F1] pt-4 text-xs text-[#202923]">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[#68746C]">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  ইমেইল
                </span>
                <span className="font-semibold">{liveEmail || profile.email}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[#68746C]">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  ফোন
                </span>
                <span className="font-mono font-semibold">{profile.phone}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[#68746C]">
                  <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  সর্বশেষ লগইন
                </span>
                <span className="font-medium">
                  {formatBengaliDate(profile.lastLoginAt) ?? profile.lastLoginAt}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[#68746C]">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  লগইন IP
                </span>
                <span className="font-mono">{profile.lastLoginIp}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Edit Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-4 rounded-xl border border-[#DCE5DF] bg-white p-6 shadow-2xs lg:col-span-8"
        >
          <h3 className="border-b border-[#F0F4F1] pb-3 text-base font-extrabold text-[#202923]">
            প্রোফাইল তথ্য সম্পাদনা
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-bold text-[#202923]">
                বাংলা নাম <span className="text-[#B91C1C]">*</span>
              </label>
              <input
                type="text"
                {...register("fullNameBn")}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
              {errors.fullNameBn ? (
                <p className="mt-1 text-xs font-semibold text-[#B91C1C]">
                  {errors.fullNameBn.message}
                </p>
              ) : null}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-bold text-[#202923]">
                English Name <span className="text-[#B91C1C]">*</span>
              </label>
              <input
                type="text"
                {...register("fullName")}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-bold text-[#202923]">
                অ্যাডমিন ইমেইল <span className="text-[#B91C1C]">*</span>
              </label>
              <input
                type="email"
                {...register("email")}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
              {errors.email ? (
                <p className="mt-1 text-xs font-semibold text-[#B91C1C]">{errors.email.message}</p>
              ) : null}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-bold text-[#202923]">
                মোবাইল নম্বর <span className="text-[#B91C1C]">*</span>
              </label>
              <input
                type="tel"
                {...register("phone")}
                className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-bold text-[#202923]">প্রতিষ্ঠানের নাম</label>
            <input
              type="text"
              {...register("organizationName")}
              className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
            />
          </div>

          <ImageUploader
            label="প্রোফাইল ছবি"
            value={avatarValue}
            onChange={(val) => setValue("avatarUrl", val, { shouldValidate: true })}
            aspectClass="aspect-[16/9] max-w-xs"
          />

          <div className="flex justify-end border-t border-[#F0F4F1] pt-4">
            <Button type="submit" variant="primary" size="md" disabled={isSubmitting}>
              <Save className="h-4 w-4" aria-hidden="true" />
              <span>Save Profile Changes</span>
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
