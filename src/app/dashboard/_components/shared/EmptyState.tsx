import type { ReactNode } from "react";
import { Inbox } from "lucide-react";

interface EmptyStateProps {
  title?: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({
  title = "কোনো তথ্য পাওয়া যায়নি",
  description = "বর্তমান ফিল্টার বা অনুসন্ধানের সাথে মিলে এমন কোনো রেকর্ড পাওয়া যায়নি।",
  action,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#DCE5DF] bg-white px-6 py-12 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F3F6F4] text-[#68746C]">
        <Inbox className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="mt-3 text-base font-bold text-[#202923]">{title}</h3>
      <p className="mt-1 max-w-md text-xs leading-relaxed text-[#68746C] sm:text-sm">
        {description}
      </p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}
