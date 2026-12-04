"use client";

import { useMemo, useState } from "react";
import { MapPin, Search } from "lucide-react";
import { DEMO_DONOR_RECOGNITION } from "@/data/donors.mock";
import { toBengaliDigits } from "@/lib/utils/format";
import { cn } from "@/lib/utils/cn";

export function DonorsDirectoryClient() {
  const categories = [
    "সব শ্রেণি",
    ...Array.from(new Set(DEMO_DONOR_RECOGNITION.map((d) => d.category))),
  ];
  const [selectedCategory, setSelectedCategory] = useState("সব শ্রেণি");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DEMO_DONOR_RECOGNITION.filter((donor) => {
      const catMatch =
        selectedCategory === "সব শ্রেণি" || donor.category === selectedCategory;
      const queryMatch =
        !q ||
        donor.name.toLowerCase().includes(q) ||
        donor.supportedActivity.toLowerCase().includes(q) ||
        donor.location.toLowerCase().includes(q);
      return catMatch && queryMatch;
    });
  }, [selectedCategory, query]);

  return (
    <div className="space-y-6">
      {/* Search + Category Filter Bar */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#333333]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="নাম, তহবিল বা এলাকা খুঁজুন..."
            aria-label="দাতা তালিকা খুঁজুন"
            className="min-h-[44px] w-full rounded-[10px] border border-[#E7EBE7] bg-white py-2 pr-4 pl-10 text-sm text-[#1F1F1F] placeholder:text-[#333333]/75 focus-visible:outline-2 focus-visible:outline-[#780107]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "min-h-[38px] cursor-pointer rounded-[10px] border px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm",
                  isActive
                    ? "border-[#780107] bg-[#780107] text-white"
                    : "border-[#E7EBE7] bg-white text-[#333333] hover:border-[#780107]/40 hover:text-[#1F1F1F]",
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop Ledger Table */}
      <div className="hidden overflow-hidden rounded-[12px] border border-[#E7EBE7] bg-white md:block">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#E7EBE7] bg-[#F8F9F7] text-xs font-semibold text-[#333333]">
              <th scope="col" className="px-5 py-3.5">
                ক্রম
              </th>
              <th scope="col" className="px-5 py-3.5">
                দাতার নাম (নমুনা)
              </th>
              <th scope="col" className="px-5 py-3.5">
                সদস্য শ্রেণি
              </th>
              <th scope="col" className="px-5 py-3.5">
                সহায়তার খাত
              </th>
              <th scope="col" className="px-5 py-3.5">
                অবস্থান
              </th>
              <th scope="col" className="px-5 py-3.5 text-right">
                সদস্যকাল
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E7EBE7]">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-8 text-center text-sm text-[#333333]">
                  অনুসন্ধান অনুযায়ী কোনো নমুনা দাতা পাওয়া যায়নি।
                </td>
              </tr>
            ) : (
              filtered.map((donor, idx) => (
                <tr key={donor.id} className="transition-colors hover:bg-[#F8F9F7]/60">
                  <td className="px-5 py-4 text-xs font-semibold text-[#333333] tabular-nums">
                    {toBengaliDigits(idx + 1)}
                  </td>
                  <td className="px-5 py-4 font-semibold text-[#1F1F1F]">{donor.name}</td>
                  <td className="px-5 py-4 text-xs font-semibold text-[#780107]">
                    {donor.category}
                  </td>
                  <td className="px-5 py-4 text-xs font-medium text-[#028D47]">
                    {donor.supportedActivity}
                  </td>
                  <td className="px-5 py-4 text-xs text-[#333333]">{donor.location}</td>
                  <td className="px-5 py-4 text-right text-xs font-medium text-[#333333]">
                    {donor.year}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Compact Directory List */}
      <div className="divide-y divide-[#E7EBE7] border-y border-[#E7EBE7] md:hidden">
        {filtered.length === 0 ? (
          <p className="py-6 text-center text-sm text-[#333333]">
            অনুসন্ধান অনুযায়ী কোনো নমুনা দাতা পাওয়া যায়নি।
          </p>
        ) : (
          filtered.map((donor, idx) => (
            <div key={donor.id} className="space-y-1.5 py-4">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#780107]">
                  {toBengaliDigits(idx + 1)}. {donor.category}
                </span>
                <span className="text-[#333333]">সদস্য: {donor.year}</span>
              </div>
              <p className="text-base font-semibold text-[#1F1F1F]">{donor.name}</p>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#333333]">
                <span className="font-medium text-[#028D47]">{donor.supportedActivity}</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {donor.location}
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      <p className="text-xs text-[#333333]">
        * নোট: এটি শুধুমাত্র প্রদর্শনের জন্য নমুনা তালিকা; ব্যক্তিগত গোপনীয়তা রক্ষার্থে দাতাদের কোনো ব্যক্তিগত ফোন নম্বর বা হিসাব বিবরণী প্রকাশ করা হয় না।
      </p>
    </div>
  );
}
