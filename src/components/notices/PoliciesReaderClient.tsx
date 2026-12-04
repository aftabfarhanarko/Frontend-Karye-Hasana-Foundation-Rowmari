"use client";

import { useState } from "react";
import { DEMO_POLICIES } from "@/data/internal-pages.mock";
import { cn } from "@/lib/utils/cn";

export function PoliciesReaderClient() {
  const [activePolicyId, setActivePolicyId] = useState(DEMO_POLICIES[0].id);
  const active =
    DEMO_POLICIES.find((p) => p.id === activePolicyId) ?? DEMO_POLICIES[0];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Narrow TOC / Selector Sidebar */}
      <nav aria-label="নীতিমালা তালিকা" className="lg:col-span-4">
        <ul className="divide-y divide-[#E7EBE7] border-y border-[#E7EBE7]">
          {DEMO_POLICIES.map((policy) => {
            const isSelected = policy.id === active.id;
            return (
              <li key={policy.id}>
                <button
                  type="button"
                  onClick={() => setActivePolicyId(policy.id)}
                  className={cn(
                    "w-full cursor-pointer px-2 py-3.5 text-left text-sm font-semibold transition-colors",
                    isSelected
                      ? "text-[#780107]"
                      : "text-[#333333] hover:text-[#1F1F1F]",
                  )}
                >
                  {policy.title}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Policy Document Reading View */}
      <article className="rounded-[12px] border border-[#E7EBE7] bg-white p-6 lg:col-span-8">
        <p className="text-xs font-medium text-[#028D47]">
          সর্বশেষ হালনাগাদ: {active.updatedAt}
        </p>
        <h3 className="mt-1.5 text-[22px] font-semibold text-[#1F1F1F]">
          {active.title}
        </h3>
        <p className="mt-2.5 text-[15px] leading-[1.75] text-[#333333]">
          {active.summary}
        </p>

        <div className="mt-5 space-y-3 border-t border-[#E7EBE7] pt-5 text-[14.5px] leading-[1.78] text-[#1F1F1F]">
          {active.clauses.map((clause) => (
            <p key={clause}>{clause}</p>
          ))}
        </div>
      </article>
    </div>
  );
}
