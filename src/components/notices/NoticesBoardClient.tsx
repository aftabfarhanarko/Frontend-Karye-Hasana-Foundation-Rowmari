"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, Megaphone, Pin } from "lucide-react";
import type { NoticeItem } from "@/types/api";
import { formatBengaliDate } from "@/lib/utils/format";
import { cn } from "@/lib/utils/cn";

interface NoticesBoardClientProps {
  notices: NoticeItem[];
}

export function NoticesBoardClient({ notices }: NoticesBoardClientProps) {
  const categories = ["সব নোটিশ", ...Array.from(new Set(notices.map((n) => n.category)))];
  const [selectedCategory, setSelectedCategory] = useState("সব নোটিশ");

  const filtered =
    selectedCategory === "সব নোটিশ"
      ? notices
      : notices.filter((n) => n.category === selectedCategory);

  return (
    <div className="space-y-6">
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

      <div className="divide-y divide-[#E7EBE7] border-y border-[#E7EBE7]">
        {filtered.map((notice) => (
          <article key={notice.id} className="py-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                {notice.isPinned ? (
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#780107] px-2.5 py-0.5 text-xs font-semibold text-white">
                    <Pin className="h-3 w-3" aria-hidden="true" />
                    গুরুত্বপূর্ণ বিজ্ঞপ্তি
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#780107]">
                    <Megaphone className="h-3.5 w-3.5" aria-hidden="true" />
                    {notice.category}
                  </span>
                )}
                {notice.isPinned ? (
                  <span className="text-xs font-semibold text-[#028D47]">
                    {notice.category}
                  </span>
                ) : null}
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#333333]">
                <CalendarDays className="h-3.5 w-3.5 text-[#028D47]" aria-hidden="true" />
                {formatBengaliDate(notice.publishedAt) ?? notice.publishedAt}
              </span>
            </div>

            <h3 className="mt-3 text-[19px] font-semibold leading-snug text-[#1F1F1F]">
              {notice.title}
            </h3>
            <p className="mt-2 text-[15px] font-medium leading-[1.7] text-[#1F1F1F]/85">
              {notice.summary}
            </p>
            <p className="mt-1.5 text-[14.5px] leading-[1.75] text-[#333333]">
              {notice.details}
            </p>

            {notice.actionHref && notice.actionLabel ? (
              <div className="mt-4">
                <Link
                  href={notice.actionHref}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#780107] transition-colors hover:text-[#028D47]"
                >
                  <span>{notice.actionLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  );
}
