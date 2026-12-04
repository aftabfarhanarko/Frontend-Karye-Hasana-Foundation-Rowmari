"use client";

import { useEffect, useState } from "react";
import { Loader2, Save } from "lucide-react";
import {
  ImageUploadField,
  PageHeader,
  inputClass,
  textareaClass,
} from "@/components/dashboard/AdminUi";
import { useGetAdminHeroQuery, useUpdateAdminHeroMutation } from "@/store/redux/kjfrApi";
import { useAdminStore } from "@/store/use-admin-store";

export default function DashboardHeroPage() {
  const { data: hero } = useGetAdminHeroQuery();
  const [updateHero, { isLoading: saving }] = useUpdateAdminHeroMutation();
  const pushToast = useAdminStore((s) => s.pushToast);

  const [headingBn, setHeadingBn] = useState("");
  const [headingEn, setHeadingEn] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [primaryButtonText, setPrimaryButtonText] = useState("");
  const [primaryButtonUrl, setPrimaryButtonUrl] = useState("");
  const [secondaryButtonText, setSecondaryButtonText] = useState("");
  const [secondaryButtonUrl, setSecondaryButtonUrl] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [isPublished, setIsPublished] = useState(true);

  useEffect(() => {
    if (!hero) return;
    setHeadingBn(hero.headingBn ?? "");
    setHeadingEn(hero.headingEn ?? "");
    setSubtitle(hero.subtitle ?? "");
    setDescription(hero.description ?? "");
    setImageUrl(hero.imageUrl ?? "");
    setPrimaryButtonText(hero.primaryButtonText ?? "");
    setPrimaryButtonUrl(hero.primaryButtonUrl ?? "");
    setSecondaryButtonText(hero.secondaryButtonText ?? "");
    setSecondaryButtonUrl(hero.secondaryButtonUrl ?? "");
    setIsActive(hero.isActive);
    setIsPublished(hero.isPublished);
  }, [hero]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateHero({
        headingBn,
        headingEn: headingEn || null,
        subtitle: subtitle || null,
        description: description || null,
        imageUrl: imageUrl || null,
        primaryButtonText: primaryButtonText || null,
        primaryButtonUrl: primaryButtonUrl || null,
        secondaryButtonText: secondaryButtonText || null,
        secondaryButtonUrl: secondaryButtonUrl || null,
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
    <div>
      <PageHeader
        title="হিরো সেকশন ম্যানেজমেন্ট"
        description="হোমপেজের প্রধান হিরো ব্যানার, শিরোনাম এবং বাটন এখান থেকে আপডেট করুন।"
      />

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-xl border border-[#DCE5DF] bg-white p-6"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#35453C]">বাংলা শিরোনাম *</label>
            <input
              type="text"
              required
              value={headingBn}
              onChange={(e) => setHeadingBn(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#35453C]">ইংরেজি শিরোনাম</label>
            <input
              type="text"
              value={headingEn}
              onChange={(e) => setHeadingEn(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#35453C]">উপ-শিরোনাম</label>
          <input
            type="text"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#35453C]">বিবরণ</label>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={textareaClass}
          />
        </div>

        <ImageUploadField label="হিরো ব্যানার ছবি" value={imageUrl} onChange={setImageUrl} folder="hero" />

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#35453C]">প্রাথমিক বাটন টেক্সট</label>
            <input
              type="text"
              value={primaryButtonText}
              onChange={(e) => setPrimaryButtonText(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#35453C]">প্রাথমিক বাটন URL</label>
            <input
              type="text"
              value={primaryButtonUrl}
              onChange={(e) => setPrimaryButtonUrl(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#35453C]">সেকেন্ডারি বাটন টেক্সট</label>
            <input
              type="text"
              value={secondaryButtonText}
              onChange={(e) => setSecondaryButtonText(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#35453C]">সেকেন্ডারি বাটন URL</label>
            <input
              type="text"
              value={secondaryButtonUrl}
              onChange={(e) => setSecondaryButtonUrl(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-6 pt-2">
          <label className="flex items-center gap-2 text-xs font-bold text-[#35453C]">
            <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
            সক্রিয় (Active)
          </label>
          <label className="flex items-center gap-2 text-xs font-bold text-[#35453C]">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
            />
            প্রকাশিত (Published)
          </label>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg bg-[#078747] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#066e3a] disabled:opacity-60 cursor-pointer"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            <span>{saving ? "সংরক্ষণ হচ্ছে..." : "পরিবর্তন সংরক্ষণ করুন"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
