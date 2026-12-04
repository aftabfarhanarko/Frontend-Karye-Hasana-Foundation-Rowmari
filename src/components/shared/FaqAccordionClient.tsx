"use client";

import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { DEMO_FAQS } from "@/data/internal-pages.mock";
import { cn } from "@/lib/utils/cn";

export function FaqAccordionClient() {
  const categories = ["সব বিষয়", "অনুদান", "কর্জে হাসানা", "স্বচ্ছতা"] as const;
  const [selectedCategory, setSelectedCategory] = useState<string>("সব বিষয়");
  const [searchTerm, setSearchTerm] = useState("");
  const [openId, setOpenId] = useState<string | null>(DEMO_FAQS[0]?.id ?? null);

  const visible = DEMO_FAQS.filter((item) => {
    const catMatch =
      selectedCategory === "সব বিষয়" || item.category === selectedCategory;
    const q = searchTerm.trim().toLowerCase();
    const searchMatch =
      !q ||
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q);
    return catMatch && searchMatch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-xs">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#333333]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="প্রশ্ন খুঁজুন..."
            aria-label="সাধারণ জিজ্ঞাসা খুঁজুন"
            className="min-h-[42px] w-full rounded-[10px] border border-[#E7EBE7] bg-white py-2 pr-4 pl-10 text-sm text-[#1F1F1F] placeholder:text-[#333333]/75 focus-visible:outline-2 focus-visible:outline-[#780107]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "min-h-[38px] cursor-pointer rounded-[10px] border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                selectedCategory === cat
                  ? "border-[#780107] bg-[#780107] text-white"
                  : "border-[#E7EBE7] bg-white text-[#333333] hover:border-[#780107]/40 hover:text-[#1F1F1F]",
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-[#E7EBE7] border-y border-[#E7EBE7]">
        {visible.length === 0 ? (
          <p className="py-6 text-center text-sm text-[#333333]">
            কোনো প্রশ্ন পাওয়া যায়নি।
          </p>
        ) : (
          visible.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left"
                >
                  <div>
                    <span className="block text-[11px] font-semibold text-[#780107]">
                      {faq.category}
                    </span>
                    <span className="mt-0.5 block text-[15.5px] font-semibold text-[#1F1F1F]">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-[#333333] transition-transform duration-200",
                      isOpen ? "rotate-180 text-[#780107]" : "",
                    )}
                    aria-hidden="true"
                  />
                </button>
                {isOpen ? (
                  <p className="pb-4 text-[14.5px] leading-[1.75] text-[#333333]">
                    {faq.answer}
                  </p>
                ) : null}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
