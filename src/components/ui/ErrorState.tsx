import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "./Button";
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
        "flex flex-col items-center justify-center rounded-2xl border border-[#C62832]/25 bg-[#C62832]/[0.03] px-6 py-10 text-center",
        className,
      )}
    >
      <div className="mb-3.5 flex h-12 w-12 items-center justify-center rounded-full bg-[#C62832]/10 text-[#C62832]">
        <AlertTriangle className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-bold text-[#202923]">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-[#68746C]">{message}</p>
      {onRetry ? (
        <Button variant="outline" size="sm" onClick={onRetry} className="mt-5">
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          পুনরায় চেষ্টা করুন
        </Button>
      ) : null}
    </div>
  );
}
