import { toBengaliDigits } from "@/lib/utils/format";

interface CampaignProgressProps {
  raisedAmount: number;
  targetAmount: number;
  label: string;
  supporterCount?: number;
}

const bnFormatter = new Intl.NumberFormat("bn-BD");

export function CampaignProgress({
  raisedAmount,
  targetAmount,
  label,
  supporterCount,
}: CampaignProgressProps) {
  const safeTarget = targetAmount > 0 ? targetAmount : 1;
  const percent = Math.min(100, Math.round((raisedAmount / safeTarget) * 100));

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs sm:text-[13.5px]">
        <span className="font-semibold text-[#1F1F1F] tabular-nums">
          সংগৃহীত:{" "}
          <span className="text-[#028D47]">৳ {bnFormatter.format(raisedAmount)}</span>
        </span>
        <span className="text-[#333333] tabular-nums">
          লক্ষ্যমাত্রা: ৳ {bnFormatter.format(targetAmount)}
        </span>
      </div>

      <div
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${label} — ${toBengaliDigits(percent)}%`}
        className="h-1.5 w-full overflow-hidden rounded-full bg-[#E8ECE8]"
      >
        <div
          className="h-full rounded-full bg-[#028D47] transition-all duration-700 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>

      <div className="flex items-center justify-between text-xs text-[#333333]">
        <span className="tabular-nums">
          {typeof supporterCount === "number"
            ? `${bnFormatter.format(supporterCount)} জন দাতা (নমুনা)`
            : "চলমান উদ্যোগ"}
        </span>
        <span className="font-semibold text-[#028D47] tabular-nums">
          {toBengaliDigits(percent)}% সম্পন্ন
        </span>
      </div>
    </div>
  );
}
