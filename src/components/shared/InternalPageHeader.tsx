import type { ReactNode } from "react";
import { PageBreadcrumb, type BreadcrumbItem } from "@/components/ui/PageBreadcrumb";
import { cn } from "@/lib/utils/cn";

interface InternalPageHeaderProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
  meta?: ReactNode;
  compactMobile?: boolean;
}

/**
 * Shared minimal editorial header for all internal KJFR pages.
 * Follows the logo color system (#780107 primary label, #1F1F1F heading, #333333 text, #E7EBE7 border).
 */
export function InternalPageHeader({
  breadcrumbs,
  eyebrow,
  title,
  description,
  action,
  meta,
  compactMobile = false,
}: InternalPageHeaderProps) {
  return (
    <section
      className={cn(
        "border-b border-[#E7EBE7] bg-white",
        compactMobile ? "py-6 sm:py-11 lg:py-12" : "py-8 sm:py-11 lg:py-12",
      )}
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <PageBreadcrumb items={breadcrumbs} />

        <div
          className={cn(
            "mt-5 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between",
            compactMobile && "mt-3 gap-3 sm:mt-5 sm:gap-5",
          )}
        >
          <div className="max-w-3xl space-y-2.5">
            <p className="font-en text-xs font-semibold uppercase tracking-[0.14em] text-[#780107]">
              {eyebrow}
            </p>
            <h1 className="text-[26px] font-semibold leading-[1.24] tracking-tight text-[#1F1F1F] sm:text-[34px] lg:text-[40px]">
              {title}
            </h1>
            {description ? (
              <p className="text-[15px] leading-[1.78] text-[#333333] sm:text-[16.5px]">
                {description}
              </p>
            ) : null}
            {meta ? <div className="pt-1">{meta}</div> : null}
          </div>

          {action ? <div className="shrink-0">{action}</div> : null}
        </div>
      </div>
    </section>
  );
}
