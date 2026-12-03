"use client";

import { useRef } from "react";
import { ImagePlus, RefreshCw, Trash2 } from "lucide-react";
import { SafeImage } from "@/components/ui/SafeImage";
import { cn } from "@/lib/utils/cn";

const PRESET_FOUNDATION_IMAGES = [
  { label: "Founder Portrait", url: "/images/founder-portrait.jpg" },
  { label: "Hero Outreach", url: "/images/hero-foundation.jpg" },
  { label: "Community Work", url: "/images/about-community.jpg" },
  { label: "Growth Fund", url: "/images/story-growth-fund.jpg" },
];

interface ImagePreviewProps {
  src?: string | null;
  alt?: string;
  aspectClass?: string;
  className?: string;
}

export function ImagePreview({
  src,
  alt = "প্রিভিউ ছবি",
  aspectClass = "aspect-[16/9]",
  className,
}: ImagePreviewProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg border border-[#DCE5DF] bg-[#F8FAF8]",
        aspectClass,
        className,
      )}
    >
      <SafeImage
        src={src || "/images/fallback-card.svg"}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 480px"
        className="object-cover"
      />
    </div>
  );
}

interface ImageUploaderProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  error?: string;
  aspectClass?: string;
}

export function ImageUploader({
  value,
  onChange,
  label = "ছবি আপলোড / পরিবর্তন",
  error,
  aspectClass = "aspect-[16/9]",
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-bold text-[#202923]">{label}</span>
        {value ? (
          <button
            type="button"
            onClick={() => onChange("")}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#B91C1C] hover:underline cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>মুছুন</span>
          </button>
        ) : null}
      </div>

      {value ? (
        <div className="relative">
          <ImagePreview src={value} aspectClass={aspectClass} />
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#DCE5DF] bg-white px-3 text-xs font-semibold text-[#202923] hover:border-[#078747] hover:text-[#078747] cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>নতুন ছবি আপলোড করুন</span>
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#DCE5DF] bg-[#F8FAF8] px-4 py-7 text-center transition-colors hover:border-[#078747]/50 hover:bg-[#DCF2E4]/25 cursor-pointer"
        >
          <ImagePlus className="h-7 w-7 text-[#078747]" aria-hidden="true" />
          <span className="mt-2 text-sm font-bold text-[#202923]">
            ডিভাইস থেকে ছবি নির্বাচন করুন
          </span>
          <span className="mt-0.5 text-xs text-[#68746C]">
            PNG, JPG বা WEBP (ডেমো প্রিভিউ মোড)
          </span>
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="/images/about-community.jpg অথবা ছবির URL দিন"
        className={cn(
          "h-10 w-full rounded-lg border bg-[#F8FAF8] px-3 text-xs text-[#202923] focus:border-[#078747] focus:bg-white focus:outline-none",
          error ? "border-[#B91C1C]" : "border-[#DCE5DF]",
        )}
      />

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] font-medium text-[#68746C]">দ্রুত বাছাই:</span>
        {PRESET_FOUNDATION_IMAGES.map((preset) => (
          <button
            key={preset.url}
            type="button"
            onClick={() => onChange(preset.url)}
            className={cn(
              "rounded border px-2 py-0.5 text-[11px] font-semibold transition-colors cursor-pointer",
              value === preset.url
                ? "border-[#078747] bg-[#DCF2E4] text-[#056B38]"
                : "border-[#DCE5DF] bg-white text-[#68746C] hover:border-[#078747]/40 hover:text-[#202923]",
            )}
          >
            {preset.label}
          </button>
        ))}
      </div>

      {error ? (
        <p role="alert" className="text-xs font-semibold text-[#B91C1C]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
