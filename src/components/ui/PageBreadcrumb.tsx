import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function PageBreadcrumb({ items, className }: PageBreadcrumbProps) {
  return (
    <nav aria-label="ব্রেডক্রাম্ব" className={cn("text-sm", className)}>
      <ol className="flex flex-wrap items-center gap-1.5 text-[#665B5C]">
        <li>
          <Link
            href="/"
            className="inline-flex items-center gap-1 rounded px-1 py-0.5 text-[#790208] transition-colors hover:text-[#038D48]"
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>হোম</span>
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="inline-flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 text-[#665B5C]/70" aria-hidden="true" />
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="rounded px-1 py-0.5 text-[#790208] transition-colors hover:text-[#038D48]"
                >
                  {item.label}
                </Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined} className="font-medium text-[#1F1718]">
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
