"use client";

import { useState } from "react";
import { Loader2, Save } from "lucide-react";
import {
  ErrorState,
  FormInput,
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
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-[#E8EAE5] bg-white p-5 shadow-[0_1px_2px_rgba(23,32,42,0.04)] sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8EAE5] pb-4">
        <span className="text-sm font-bold text-[#334155]">হিরো ব্যানার কনফিগারেশন</span>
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

      <div className="grid gap-4 sm:grid-cols-2">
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

      <ImageUploadField label="হিরো ব্যানার ছবি" value={imageUrl} onChange={setImageUrl} folder="hero" />

      <div className="grid gap-4 sm:grid-cols-2">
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

      <div className="flex flex-wrap gap-6 pt-1 text-xs font-semibold text-[#334155]">
        <label className="flex min-h-[36px] items-center gap-2">
          <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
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

      <div className="pt-2">
        <PrimaryButton type="submit" disabled={saving}>
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          <span>{saving ? "সংরক্ষণ হচ্ছে..." : "পরিবর্তন সংরক্ষণ করুন"}</span>
        </PrimaryButton>
      </div>
    </form>
  );
}

export default function DashboardHeroPage() {
  const { data: hero, isLoading, isError, refetch } = useGetAdminHeroQuery();

  return (
    <div className="space-y-5">
      <PageHeader
        title="হিরো সেকশন ম্যানেজমেন্ট"
        description="হোমপেজের প্রধান হিরো ব্যানার, শিরোনাম এবং বাটন এখান থেকে আপডেট করুন।"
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
