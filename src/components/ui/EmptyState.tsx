import { Inbox } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

interface EmptyStateProps {
  title?: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({
  title = "কোনো তথ্য পাওয়া যায়নি",
  description = "বর্তমানে এই বিভাগে প্রদর্শনের জন্য কোনো প্রকাশিত তথ্য নেই। অনুগ্রহ করে পরে আবার দেখুন।",
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-[12px] border border-dashed border-[#E7EBE7] bg-white px-6 py-12 text-center",
        className,
      )}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#E7EBE7] bg-[#F8F9F7] text-[#780107]">
        <Inbox className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-semibold text-[#1F1F1F]">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-[#333333]">{description}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}
