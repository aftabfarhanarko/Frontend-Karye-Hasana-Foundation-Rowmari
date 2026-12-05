"use client";

import { useState } from "react";
import type { Activity } from "@/types/api";
import { ActivityCard } from "@/components/activities/ActivityCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { cn } from "@/lib/utils/cn";

interface ActivitiesDirectoryClientProps {
  activities: Activity[];
}

export function ActivitiesDirectoryClient({
  activities,
}: ActivitiesDirectoryClientProps) {
  const categories = [
    "সকল কর্মসূচি",
    ...Array.from(
      new Set(activities.map((item) => item.category).filter((c): c is string => Boolean(c))),
    ),
  ];
  const [selectedCategory, setSelectedCategory] = useState("সকল কর্মসূচি");

  const filtered =
    selectedCategory === "সকল কর্মসূচি"
      ? activities
      : activities.filter((item) => item.category === selectedCategory);

  if (activities.length === 0) {
    return <EmptyState title="বর্তমানে কোনো কার্যক্রম প্রকাশিত নেই" />;
  }

  return (
    <div className="space-y-8">
      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "min-h-[40px] cursor-pointer rounded-[10px] border px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm",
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

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </div>
      ) : null}
    </div>
  );
}
