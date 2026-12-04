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
              "min-h-[40px] cursor-pointer rounded-[10px] border px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm",
              selectedCategory === cat
                ? "border-[#780107] bg-[#780107] text-white"
                : "border-[#E7EBE7] bg-white text-[#333333] hover:border-[#780107]/40 hover:text-[#1F1F1F]",
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((photo) => (
          <figure key={photo.id} className="group flex flex-col">
            <button
              type="button"
              onClick={() => setActivePhoto(photo)}
              aria-label={`${photo.title} — বড় করে দেখুন`}
              className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-[12px] border border-[#E7EBE7] bg-[#F8F9F7]"
            >
              <SafeImage
                src={photo.imageUrl}
                alt={photo.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute top-3 left-3 rounded-md border border-[#E7EBE7] bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-[#780107]">
                {photo.category}
              </span>
              <span className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E7EBE7] bg-white/95 text-[#780107] opacity-0 transition-opacity group-hover:opacity-100">
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>

            <figcaption className="mt-3.5">
              <h2 className="text-[17px] font-semibold text-[#1F1F1F]">{photo.title}</h2>
              <p className="mt-1 text-sm leading-[1.7] text-[#333333]">{photo.caption}</p>
              <p className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#028D47]">
                <MapPin className="h-3.5 w-3.5 text-[#780107]" aria-hidden="true" />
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
          <Dialog.Overlay className="fixed inset-0 z-50 bg-[#1F1F1F]/60 backdrop-blur-[2px]" />
          <Dialog.Content className="fixed top-1/2 left-1/2 z-50 w-[min(92vw,42rem)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[14px] border border-[#E7EBE7] bg-white shadow-xl focus:outline-none">
            {activePhoto ? (
              <div>
                <div className="relative aspect-[16/10] w-full bg-[#F8F9F7]">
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
                      className="absolute top-3 right-3 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[10px] border border-[#E7EBE7] bg-white text-[#1F1F1F] hover:border-[#780107] hover:text-[#780107]"
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>
                <div className="p-5 sm:p-6">
                  <span className="inline-block text-xs font-semibold text-[#780107]">
                    {activePhoto.category}
                  </span>
                  <Dialog.Title className="mt-1.5 text-lg font-semibold text-[#1F1F1F] sm:text-xl">
                    {activePhoto.title}
                  </Dialog.Title>
                  <Dialog.Description className="mt-1.5 text-sm leading-relaxed text-[#333333]">
                    {activePhoto.caption}
                  </Dialog.Description>
                  <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#A50016]">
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
