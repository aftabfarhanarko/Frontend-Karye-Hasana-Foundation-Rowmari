import { AlertTriangle, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorState({
  title = "তথ্য লোড করতে সমস্যা হয়েছে",
  message = "দুঃখিত, এই মুহূর্তে তথ্যটি প্রদর্শন করা যাচ্ছে না। অনুগ্রহ করে কিছুক্ষণ পর পুনরায় চেষ্টা করুন।",
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-center justify-center rounded-[12px] border border-[#780107]/25 bg-white px-6 py-10 text-center",
        className,
      )}
    >
      <div className="mb-3.5 flex h-12 w-12 items-center justify-center rounded-full border border-[#E7EBE7] bg-[#F8F9F7] text-[#780107]">
        <AlertTriangle className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-semibold text-[#1F1F1F]">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-[#333333]">{message}</p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-[10px] border border-[#E7EBE7] bg-white px-4 py-2 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F9F7]"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          পুনরায় চেষ্টা করুন
        </button>
      ) : null}
    </div>
  );
}
