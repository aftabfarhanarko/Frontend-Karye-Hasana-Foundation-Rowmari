"use client";

import { useState } from "react";
import { Eye, Loader2, Save } from "lucide-react";
import {
  ErrorState,
  FormInput,
  FormSection,
  FormTextarea,
  ImageUploadField,
  LoadingSkeleton,
  PageHeader,
  PrimaryButton,
  StatusBadge,
} from "@/components/dashboard/AdminUi";
import type { AdminHero } from "@/lib/api/admin";
import { useGetAdminHeroQuery, useUpdateAdminHeroMutation } from "@/store/redux/kjfrApi";
import { useAdminStore } from "@/store/use-admin-store";

function HeroForm({ hero }: { hero: AdminHero | null }) {
  const [updateHero, { isLoading: saving }] = useUpdateAdminHeroMutation();
  const pushToast = useAdminStore((s) => s.pushToast);

  const [headingBn, setHeadingBn] = useState(hero?.headingBn ?? "");
  const [headingEn, setHeadingEn] = useState(hero?.headingEn ?? "");
  const [subtitle, setSubtitle] = useState(hero?.subtitle ?? "");
  const [description, setDescription] = useState(hero?.description ?? "");
  const [imageUrl, setImageUrl] = useState(hero?.imageUrl ?? "");
  const [primaryButtonText, setPrimaryButtonText] = useState(hero?.primaryButtonText ?? "");
  const [primaryButtonUrl, setPrimaryButtonUrl] = useState(hero?.primaryButtonUrl ?? "");
  const [secondaryButtonText, setSecondaryButtonText] = useState(hero?.secondaryButtonText ?? "");
  const [secondaryButtonUrl, setSecondaryButtonUrl] = useState(hero?.secondaryButtonUrl ?? "");
  const [isActive, setIsActive] = useState(hero?.isActive ?? true);
  const [isPublished, setIsPublished] = useState(hero?.isPublished ?? true);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateHero({
        headingBn: headingBn.trim(),
        headingEn: headingEn.trim() || null,
        subtitle: subtitle.trim() || null,
        description: description.trim() || null,
        imageUrl: imageUrl.trim() || null,
        primaryButtonText: primaryButtonText.trim() || null,
        primaryButtonUrl: primaryButtonUrl.trim() || null,
        secondaryButtonText: secondaryButtonText.trim() || null,
        secondaryButtonUrl: secondaryButtonUrl.trim() || null,
        isActive,
        isPublished,
      }).unwrap();
      pushToast({ title: "হিরো সেকশন আপডেট হয়েছে", variant: "success" });
    } catch (err) {
      pushToast({
        title: "হিরো আপডেট ব্যর্থ হয়েছে",
        description:
          typeof err === "object" && err !== null && "message" in err
            ? String((err as { message: string }).message)
            : undefined,
        variant: "error",
      });
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Editor Column */}
      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-[12px] border border-[#E8ECE8] bg-white p-5 sm:p-6 lg:col-span-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8ECE8] pb-3.5">
          <span className="text-[15px] font-semibold text-[#202923]">হিরো ব্যানার এডিটর</span>
          <div className="flex gap-2">
            <StatusBadge
              label={isActive ? "Active" : "Inactive"}
              variant={isActive ? "success" : "neutral"}
            />
            <StatusBadge
              label={isPublished ? "Published" : "Draft"}
              variant={isPublished ? "success" : "warning"}
            />
          </div>
        </div>

        <FormSection title="শিরোনাম ও বিবরণ">
          <div className="grid gap-3.5 sm:grid-cols-2">
            <FormInput
              label="বাংলা শিরোনাম *"
              type="text"
              required
              value={headingBn}
              onChange={(e) => setHeadingBn(e.target.value)}
            />
            <FormInput
              label="ইংরেজি শিরোনাম"
              type="text"
              value={headingEn}
              onChange={(e) => setHeadingEn(e.target.value)}
            />
          </div>
          <FormInput
            label="উপ-শিরোনাম"
            type="text"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
          />
          <FormTextarea
            label="বিবরণ"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </FormSection>

        <FormSection title="হিরো ছবি ও অ্যাকশন বাটন">
          <ImageUploadField
            label="হিরো ব্যানার ছবি"
            value={imageUrl}
            onChange={setImageUrl}
            folder="hero"
          />
          <div className="grid gap-3.5 sm:grid-cols-2">
            <FormInput
              label="প্রাথমিক বাটন টেক্সট"
              type="text"
              value={primaryButtonText}
              onChange={(e) => setPrimaryButtonText(e.target.value)}
            />
            <FormInput
              label="প্রাথমিক বাটন URL"
              type="text"
              value={primaryButtonUrl}
              onChange={(e) => setPrimaryButtonUrl(e.target.value)}
            />
            <FormInput
              label="সেকেন্ডারি বাটন টেক্সট"
              type="text"
              value={secondaryButtonText}
              onChange={(e) => setSecondaryButtonText(e.target.value)}
            />
            <FormInput
              label="সেকেন্ডারি বাটন URL"
              type="text"
              value={secondaryButtonUrl}
              onChange={(e) => setSecondaryButtonUrl(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-6 pt-1 text-[12.5px] font-semibold text-[#202923]">
            <label className="flex min-h-[36px] items-center gap-2">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
              />
              সক্রিয় (Active)
            </label>
            <label className="flex min-h-[36px] items-center gap-2">
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
              />
              প্রকাশিত (Published)
            </label>
          </div>
        </FormSection>

        <div className="pt-1">
          <PrimaryButton type="submit" disabled={saving}>
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            <span>{saving ? "সংরক্ষণ হচ্ছে..." : "পরিবর্তন সংরক্ষণ করুন"}</span>
          </PrimaryButton>
        </div>
      </form>

      {/* Live Preview Column */}
      <div className="space-y-3 lg:col-span-5">
        <div className="sticky top-24 rounded-[12px] border border-[#E8ECE8] bg-white p-5">
          <div className="mb-4 flex items-center justify-between border-b border-[#E8ECE8] pb-3">
            <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#202923]">
              <Eye className="h-4 w-4 text-[#028D47]" />
              <span>হোমপেজ হিরো প্রিভিউ</span>
            </span>
            <StatusBadge label="Live Preview" variant="info" />
          </div>

          <div className="relative overflow-hidden rounded-[12px] border border-[#E8ECE8] bg-[#202923] p-5 text-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl || "/images/hero-bg.jpg"}
              alt={headingBn || "Hero background preview"}
              className="absolute inset-0 h-full w-full object-cover opacity-35"
            />
            <div className="relative z-10 space-y-3">
              {subtitle ? (
                <p className="inline-flex rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white/90">
                  {subtitle}
                </p>
              ) : null}
              <h3 className="text-[20px] font-bold leading-snug text-white">
                {headingBn || "কর্জে হাসানা ফাউন্ডেশন রৌমারী"}
              </h3>
              {description ? (
                <p className="line-clamp-3 text-[12.5px] leading-relaxed text-white/85">
                  {description}
                </p>
              ) : null}
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="inline-flex rounded-[10px] bg-[#780107] px-3.5 py-1.5 text-[12px] font-semibold text-white">
                  {primaryButtonText || "অনুদান প্রদান করুন"}
                </span>
                <span className="inline-flex rounded-[10px] border border-white/30 px-3.5 py-1.5 text-[12px] font-semibold text-white">
                  {secondaryButtonText || "আমাদের সম্পর্কে জানুন"}
                </span>
              </div>
            </div>
          </div>

          {headingEn ? (
            <p className="font-en mt-3 text-[11.5px] text-[#69736D]">EN Heading: {headingEn}</p>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default function DashboardHeroPage() {
  const { data: hero, isLoading, isError, refetch } = useGetAdminHeroQuery();

  return (
    <div className="space-y-5">
      <PageHeader
        breadcrumb={[{ label: "হিরো সেকশন ম্যানেজমেন্ট" }]}
        title="হিরো সেকশন ম্যানেজমেন্ট"
        description="পাবলিক হোমপেজের প্রধান হিরো ব্যানার, শিরোনাম এবং বাটন এখান থেকে আপডেট করুন।"
      />

      {isLoading ? (
        <LoadingSkeleton rows={5} />
      ) : isError ? (
        <ErrorState
          description="হিরো সেকশন ডেটা লোড করা যায়নি।"
          onRetry={() => void refetch()}
        />
      ) : (
        <HeroForm key={hero?.updatedAt ?? "hero-init"} hero={hero ?? null} />
      )}
    </div>
  );
}
