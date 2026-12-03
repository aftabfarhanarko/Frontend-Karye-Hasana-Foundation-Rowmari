"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { MapPin, X, ZoomIn } from "lucide-react";
import type { ActivityGalleryItem } from "@/types/api";
import { SafeImage } from "@/components/ui/SafeImage";
import { cn } from "@/lib/utils/cn";

interface GalleryGridClientProps {
  items: ActivityGalleryItem[];
}

export function GalleryGridClient({ items }: GalleryGridClientProps) {
  const categories = ["সব ছবি", ...Array.from(new Set(items.map((item) => item.category)))];
  const [selectedCategory, setSelectedCategory] = useState("সব ছবি");
  const [activePhoto, setActivePhoto] = useState<ActivityGalleryItem | null>(null);

  const visibleItems =
    selectedCategory === "সব ছবি"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={cn(
              "min-h-[40px] rounded-lg border px-4 py-1.5 text-xs font-bold transition-colors sm:text-sm cursor-pointer",
              selectedCategory === cat
                ? "border-[#078747] bg-[#078747] text-white"
                : "border-[#DCE5DF] bg-white text-[#202923] hover:border-[#078747]/40 hover:text-[#078747]",
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((photo) => (
          <figure
            key={photo.id}
            className="group overflow-hidden rounded-2xl border border-[#DCE5DF] bg-white shadow-xs transition-shadow hover:shadow-md"
          >
            <button
              type="button"
              onClick={() => setActivePhoto(photo)}
              aria-label={`${photo.title} — বড় করে দেখুন`}
              className="relative block aspect-[4/3] w-full overflow-hidden bg-[#F8FAF8] cursor-pointer"
            >
              <SafeImage
                src={photo.imageUrl}
                alt={photo.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 rounded-md bg-[#078747] px-2.5 py-1 text-[11px] font-bold text-white shadow-xs">
                {photo.category}
              </span>
              <span className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#078747] opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>

            <figcaption className="p-4 sm:p-5">
              <h2 className="text-base font-extrabold text-[#202923]">{photo.title}</h2>
              <p className="mt-1 text-sm leading-relaxed text-[#68746C]">{photo.caption}</p>
              <p className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#790208]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{photo.location}</span>
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      <Dialog.Root
        open={Boolean(activePhoto)}
        onOpenChange={(open) => {
          if (!open) setActivePhoto(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs" />
          <Dialog.Content className="fixed top-1/2 left-1/2 z-50 w-[min(92vw,42rem)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-[#DCE5DF] bg-white shadow-2xl focus:outline-none">
            {activePhoto ? (
              <div>
                <div className="relative aspect-[16/10] w-full bg-[#F8FAF8]">
                  <SafeImage
                    src={activePhoto.imageUrl}
                    alt={activePhoto.title}
                    fill
                    sizes="(max-width: 768px) 92vw, 672px"
                    className="object-cover"
                  />
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="বন্ধ করুন"
                      className="absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/95 text-[#202923] shadow-md hover:bg-white cursor-pointer"
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>
                <div className="p-5 sm:p-6">
                  <span className="inline-block rounded bg-[#078747]/12 px-2.5 py-0.5 text-xs font-bold text-[#078747]">
                    {activePhoto.category}
                  </span>
                  <Dialog.Title className="mt-2 text-lg font-extrabold text-[#202923] sm:text-xl">
                    {activePhoto.title}
                  </Dialog.Title>
                  <Dialog.Description className="mt-1.5 text-sm leading-relaxed text-[#68746C]">
                    {activePhoto.caption}
                  </Dialog.Description>
                  <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#790208]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{activePhoto.location}</span>
                  </p>
                </div>
              </div>
            ) : null}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
