import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface StatisticsCardProps {
  label: string;
  value: string | number;
  sublabel?: string;
  icon: LucideIcon;
  tone?: "green" | "amber" | "red" | "neutral";
}

const TONE_MAP = {
  green: "bg-[#078747]/10 text-[#078747]",
  amber: "bg-[#E6B85C]/25 text-[#946800]",
  red: "bg-[#790208]/10 text-[#790208]",
  neutral: "bg-[#F1F5F2] text-[#35453C]",
} as const;

export function StatisticsCard({
  label,
  value,
  sublabel,
  icon: Icon,
  tone = "green",
}: StatisticsCardProps) {
  return (
    <div className="rounded-xl border border-[#DCE5DF] bg-white p-4 shadow-2xs transition-shadow hover:shadow-xs sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-[#68746C]">{label}</p>
          <p className="mt-2 truncate text-xl font-extrabold tabular-nums text-[#202923] sm:text-2xl">
            {value}
          </p>
        </div>
        <div
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
            TONE_MAP[tone],
          )}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>
      {sublabel ? (
        <p className="mt-2.5 truncate border-t border-[#F0F4F1] pt-2 text-xs text-[#68746C]">
          {sublabel}
        </p>
      ) : null}
    </div>
  );
}
