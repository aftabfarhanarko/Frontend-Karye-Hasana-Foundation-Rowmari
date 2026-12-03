import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  description: string;
  badgeText?: string;
  actions?: ReactNode;
}

export function PageHeader({
  title,
  description,
  badgeText,
  actions,
}: PageHeaderProps) {
  return (
    <div className="flex flex-col justify-between gap-4 border-b border-[#DCE5DF] pb-5 sm:flex-row sm:items-end">
      <div>
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-2xl font-extrabold tracking-tight text-[#202923] sm:text-[1.75rem]">
            {title}
          </h1>
          {badgeText ? (
            <span className="rounded-md border border-[#078747]/25 bg-[#078747]/8 px-2.5 py-0.5 text-xs font-semibold text-[#078747]">
              {badgeText}
            </span>
          ) : null}
        </div>
        <p className="mt-1.5 max-w-2xl text-sm text-[#68746C]">{description}</p>
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2.5">{actions}</div> : null}
    </div>
  );
}
