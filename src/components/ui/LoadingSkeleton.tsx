import { cn } from "@/lib/utils/cn";

interface LoadingSkeletonProps {
  variant?: "cards" | "hero" | "form" | "detail" | "stats";
  count?: number;
  className?: string;
}

export function LoadingSkeleton({
  variant = "cards",
  count = 3,
  className,
}: LoadingSkeletonProps) {
  if (variant === "hero") {
    return (
      <div
        role="status"
        aria-label="হিরো সেকশন লোড হচ্ছে"
        className={cn(
          "h-[460px] w-full animate-pulse rounded-2xl bg-[#064B36]/25",
          className,
        )}
      />
    );
  }

  if (variant === "form") {
    return (
      <div
        role="status"
        aria-label="ফর্ম লোড হচ্ছে"
        className={cn("space-y-4 rounded-xl bg-white/80 p-6", className)}
      >
        <div className="h-5 w-40 animate-pulse rounded bg-[#68746C]/20" />
        <div className="h-12 w-full animate-pulse rounded-lg bg-[#68746C]/15" />
        <div className="h-12 w-full animate-pulse rounded-lg bg-[#68746C]/15" />
        <div className="h-12 w-full animate-pulse rounded-lg bg-[#078747]/25" />
      </div>
    );
  }

  if (variant === "stats") {
    return (
      <div
        role="status"
        aria-label="পরিসংখ্যান লোড হচ্ছে"
        className={cn("grid grid-cols-2 gap-4 lg:grid-cols-4", className)}
      >
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-32 animate-pulse rounded-xl border border-[#dce5df] bg-white p-5"
          />
        ))}
      </div>
    );
  }

  if (variant === "detail") {
    return (
      <div role="status" aria-label="বিস্তারিত তথ্য লোড হচ্ছে" className={cn("space-y-6", className)}>
        <div className="h-8 w-2/3 animate-pulse rounded-lg bg-[#68746C]/20" />
        <div className="aspect-[16/9] w-full animate-pulse rounded-2xl bg-[#68746C]/15" />
        <div className="space-y-3">
          <div className="h-4 w-full animate-pulse rounded bg-[#68746C]/15" />
          <div className="h-4 w-5/6 animate-pulse rounded bg-[#68746C]/15" />
          <div className="h-4 w-4/6 animate-pulse rounded bg-[#68746C]/15" />
        </div>
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-label="তথ্য লোড হচ্ছে"
      className={cn("grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3", className)}
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-xl border border-[#dce5df] bg-white p-4 shadow-xs"
        >
          <div className="aspect-[16/10] w-full animate-pulse rounded-lg bg-[#68746C]/15" />
          <div className="mt-4 space-y-2.5">
            <div className="h-5 w-3/4 animate-pulse rounded bg-[#68746C]/20" />
            <div className="h-4 w-full animate-pulse rounded bg-[#68746C]/15" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-[#68746C]/15" />
          </div>
        </div>
      ))}
    </div>
  );
}
