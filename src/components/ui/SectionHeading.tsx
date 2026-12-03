import { cn } from "@/lib/utils/cn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "default" | "light" | "secondary";
  className?: string;
  headingAs?: "h1" | "h2" | "h3";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "default",
  className,
  headingAs: Heading = "h2",
}: SectionHeadingProps) {
  const isCenter = align === "center";

  const titleColor =
    tone === "light"
      ? "text-white"
      : tone === "secondary"
        ? "text-[#790208]"
        : "text-[#032D23]";

  const subtitleColor = tone === "light" ? "text-white/85" : "text-[#68746C]";

  const eyebrowBg =
    tone === "light"
      ? "bg-white/15 text-[#E6B85C] border-white/25"
      : tone === "secondary"
        ? "bg-[#790208]/10 text-[#790208] border-[#790208]/25"
        : "bg-[#078747]/10 text-[#064B36] border-[#078747]/20";

  return (
    <div
      className={cn(
        "space-y-3",
        isCenter ? "mx-auto max-w-2xl text-center" : "text-left",
        className,
      )}
    >
      {eyebrow ? (
        <span
          className={cn(
            "inline-flex items-center rounded-md border px-3 py-1 text-xs font-semibold tracking-wide",
            eyebrowBg,
          )}
        >
          {eyebrow}
        </span>
      ) : null}
      <Heading
        className={cn(
          "text-2xl font-extrabold leading-snug tracking-tight sm:text-3xl lg:text-[2.125rem]",
          titleColor,
        )}
      >
        {title}
      </Heading>
      {subtitle ? (
        <p className={cn("text-sm leading-relaxed sm:text-base", subtitleColor)}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
