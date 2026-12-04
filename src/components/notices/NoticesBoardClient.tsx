"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, Megaphone, Pin } from "lucide-react";
import type { NoticeItem } from "@/types/api";
import { formatBengaliDate } from "@/lib/utils/format";
import { Button } from "@/components/ui/Button";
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
              "min-h-[40px] rounded-lg border px-4 py-1.5 text-xs font-bold transition-colors sm:text-sm cursor-pointer",
              selectedCategory === cat
                ? "border-[#009B55] bg-[#009B55] text-white"
                : "border-[#E8EAE5] bg-white text-[#334155] hover:border-[#009B55]/40 hover:text-[#009B55]",
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((notice) => (
          <article
            key={notice.id}
            className={cn(
              "rounded-2xl border bg-white p-5 shadow-xs transition-shadow hover:shadow-md sm:p-7",
              notice.isPinned ? "border-[#A50016]/35 bg-[#FFFDFB]" : "border-[#E8EAE5]",
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                {notice.isPinned ? (
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#A50016] px-2.5 py-1 text-xs font-bold text-white">
                    <Pin className="h-3 w-3" aria-hidden="true" />
                    গুরুত্বপূর্ণ বিজ্ঞপ্তি
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#009B55]/12 px-2.5 py-1 text-xs font-bold text-[#009B55]">
                    <Megaphone className="h-3 w-3" aria-hidden="true" />
                    {notice.category}
                  </span>
                )}
                {notice.isPinned ? (
                  <span className="rounded-md bg-[#009B55]/10 px-2.5 py-1 text-xs font-semibold text-[#009B55]">
                    {notice.category}
                  </span>
                ) : null}
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
                <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                {formatBengaliDate(notice.publishedAt) ?? notice.publishedAt}
              </span>
            </div>

            <h2 className="mt-3 text-lg font-extrabold leading-snug text-[#334155] sm:text-xl">
              {notice.title}
            </h2>
            <p className="mt-2 text-sm font-medium leading-relaxed text-[#334155]/90">
              {notice.summary}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{notice.details}</p>

            {notice.actionHref && notice.actionLabel ? (
              <div className="mt-4 pt-2">
                <Button asChild variant="outlineGreen" size="sm">
                  <Link href={notice.actionHref}>
                    <span>{notice.actionLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  );
}
