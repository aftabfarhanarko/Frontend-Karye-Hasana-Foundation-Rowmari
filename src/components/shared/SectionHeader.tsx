import { cn } from "@/lib/utils/cn";

interface SectionHeaderProps {
  label: string;
  heading: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

/**
 * Editorial section header matching KJFR minimal typography hierarchy:
 * - Uppercase English label in logo emerald green (#028D47)
 * - Bengali heading at 26px–40px with restrained weight 600
 * - Muted readable description in #333333
 */
export function SectionHeader({
  label,
  heading,
  subtitle,
  align = "left",
  className,
}: SectionHeaderProps) {
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "space-y-2.5",
        isCentered ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left",
        className,
      )}
    >
      <p className="font-en text-xs font-semibold uppercase tracking-[0.14em] text-[#780107]">
        {label}
      </p>
      <h2 className="text-[26px] font-semibold leading-[1.26] tracking-tight text-[#1F1F1F] sm:text-[34px] lg:text-[38px]">
        {heading}
      </h2>
      {subtitle ? (
        <p className="text-[15px] leading-[1.75] text-[#333333] sm:text-[16.5px]">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
