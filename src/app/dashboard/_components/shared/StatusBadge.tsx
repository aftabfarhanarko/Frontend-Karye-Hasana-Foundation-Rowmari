import { cn } from "@/lib/utils/cn";

type BadgeVariant =
  | "APPROVED"
  | "PENDING"
  | "REJECTED"
  | "ACTIVE"
  | "INACTIVE"
  | "PUBLISHED"
  | "DRAFT"
  | "FEATURED"
  | "ONGOING"
  | "UPCOMING"
  | "COMPLETED"
  | "ARCHIVED"
  | "CURRENT";

const STYLE_MAP: Record<BadgeVariant, string> = {
  APPROVED: "border-[#078747]/30 bg-[#DCF2E4] text-[#056B38]",
  ACTIVE: "border-[#078747]/30 bg-[#DCF2E4] text-[#056B38]",
  PUBLISHED: "border-[#078747]/30 bg-[#DCF2E4] text-[#056B38]",
  ONGOING: "border-[#078747]/30 bg-[#DCF2E4] text-[#056B38]",
  CURRENT: "border-[#078747]/30 bg-[#DCF2E4] text-[#056B38]",
  FEATURED: "border-[#E6B85C]/60 bg-[#FBF1D4] text-[#7A5400]",
  PENDING: "border-[#E6B85C]/60 bg-[#FBF1D4] text-[#7A5400]",
  UPCOMING: "border-[#E6B85C]/60 bg-[#FBF1D4] text-[#7A5400]",
  DRAFT: "border-[#DCE5DF] bg-[#F3F6F4] text-[#4E5D53]",
  INACTIVE: "border-[#DCE5DF] bg-[#F3F6F4] text-[#4E5D53]",
  COMPLETED: "border-[#DCE5DF] bg-[#EAF1EC] text-[#2B4739]",
  ARCHIVED: "border-[#DCE5DF] bg-[#F3F4F6] text-[#68746C]",
  REJECTED: "border-[#DC2626]/25 bg-[#FEE2E2] text-[#B91C1C]",
};

interface StatusBadgeProps {
  status: string;
  label?: string;
  className?: string;
}

export function StatusBadge({ status, label, className }: StatusBadgeProps) {
  const key = status.toUpperCase() as BadgeVariant;
  const variantClass = STYLE_MAP[key] ?? "border-[#DCE5DF] bg-[#F3F6F4] text-[#4E5D53]";

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-bold tracking-wide whitespace-nowrap",
        variantClass,
        className,
      )}
    >
      {label ?? status}
    </span>
  );
}
