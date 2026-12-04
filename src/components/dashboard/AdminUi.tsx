"use client";

import type {
  ButtonHTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Inbox,
  Info,
  LayoutGrid,
  Loader2,
  MoreHorizontal,
  RefreshCw,
  Search,
  Table2,
  Trash2,
  Upload,
  X,
  XCircle,
} from "lucide-react";
import { extractApiErrorMessage } from "@/services/api";
import { uploadAdminImage, type UploadFolder } from "@/services/upload/image-upload";
import { useAdminStore } from "@/store/use-admin-store";
import { toBengaliDigits } from "@/lib/utils/format";
import { cn } from "@/lib/utils/cn";

export const inputClass =
  "min-h-[42px] w-full rounded-[10px] border border-[#E8ECE8] bg-white px-3.5 py-2 text-[13.5px] text-[#202923] placeholder:text-[#929A94] transition-colors focus:border-[#780107] focus:outline-none focus:ring-2 focus:ring-[#780107]/12";

export const textareaClass =
  "w-full rounded-[10px] border border-[#E8ECE8] bg-white px-3.5 py-2.5 text-[13.5px] text-[#202923] placeholder:text-[#929A94] transition-colors focus:border-[#780107] focus:outline-none focus:ring-2 focus:ring-[#780107]/12";

export function PrimaryButton({
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={cn(
        "inline-flex min-h-[40px] items-center justify-center gap-2 rounded-[10px] bg-[#780107] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#5D0105] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#780107]/30 disabled:cursor-not-allowed disabled:opacity-55 cursor-pointer",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={cn(
        "inline-flex min-h-[40px] items-center justify-center gap-2 rounded-[10px] border border-[#E8ECE8] bg-white px-4 py-2 text-[13px] font-semibold text-[#202923] transition-colors hover:bg-[#F5F7F4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#780107]/15 disabled:cursor-not-allowed disabled:opacity-55 cursor-pointer",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function SuccessButton({
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={cn(
        "inline-flex min-h-[40px] items-center justify-center gap-2 rounded-[10px] bg-[#028D47] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#027239] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#028D47]/30 disabled:cursor-not-allowed disabled:opacity-55 cursor-pointer",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function DangerButton({
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={cn(
        "inline-flex min-h-[40px] items-center justify-center gap-2 rounded-[10px] border border-[#780107]/25 bg-[#780107]/[0.06] px-4 py-2 text-[13px] font-semibold text-[#780107] transition-colors hover:bg-[#780107] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#780107]/25 disabled:cursor-not-allowed disabled:opacity-55 cursor-pointer",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function FormField({
  label,
  hint,
  required,
  children,
}: {
  label?: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      {label ? (
        <label className="mb-1.5 block text-[12px] font-semibold text-[#202923]">
          {label}
          {required ? <span className="ml-0.5 text-[#780107]">*</span> : null}
        </label>
      ) : null}
      {children}
      {hint ? <p className="mt-1 text-[11px] text-[#69736D]">{hint}</p> : null}
    </div>
  );
}

export function FormSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-4 rounded-[12px] border border-[#E8ECE8] bg-[#F8F9F7]/60 p-4">
      <div className="border-b border-[#E8ECE8] pb-2.5">
        <h3 className="text-[13px] font-semibold text-[#202923]">{title}</h3>
        {description ? <p className="mt-0.5 text-[11.5px] text-[#69736D]">{description}</p> : null}
      </div>
      <div className="space-y-3.5">{children}</div>
    </div>
  );
}

export function FormInput({
  label,
  hint,
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label?: string; hint?: string }) {
  return (
    <FormField label={label} hint={hint}>
      <input {...props} className={cn(inputClass, className)} />
    </FormField>
  );
}

export function FormTextarea({
  label,
  hint,
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string; hint?: string }) {
  return (
    <FormField label={label} hint={hint}>
      <textarea {...props} className={cn(textareaClass, className)} />
    </FormField>
  );
}

export function FormSelect({
  label,
  hint,
  className,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { label?: string; hint?: string }) {
  return (
    <FormField label={label} hint={hint}>
      <select {...props} className={cn(inputClass, className)}>
        {children}
      </select>
    </FormField>
  );
}

export function Breadcrumb({
  items,
}: {
  items: Array<{ label: string; href?: string }>;
}) {
  return (
    <nav aria-label="ব্রেডক্রাম্ব" className="mb-1.5 flex flex-wrap items-center gap-1.5 text-[12px] text-[#69736D]">
      <Link href="/dashboard" className="font-medium transition-colors hover:text-[#780107]">
        ড্যাশবোর্ড
      </Link>
      {items.map((item) => (
        <span key={item.label} className="inline-flex items-center gap-1.5">
          <span className="text-[#929A94]" aria-hidden="true">
            /
          </span>
          {item.href ? (
            <Link href={item.href} className="font-medium transition-colors hover:text-[#780107]">
              {item.label}
            </Link>
          ) : (
            <span className="font-semibold text-[#202923]">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function PageHeader({
  title,
  description,
  breadcrumb,
  action,
}: {
  title: string;
  description?: string;
  breadcrumb?: Array<{ label: string; href?: string }>;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-3.5 border-b border-[#E8ECE8] pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        {breadcrumb && breadcrumb.length > 0 ? <Breadcrumb items={breadcrumb} /> : null}
        <h1 className="text-[22px] font-semibold tracking-tight text-[#202923] sm:text-[26px]">
          {title}
        </h1>
        {description ? (
          <p className="mt-1 max-w-2xl text-[13.5px] leading-relaxed text-[#69736D]">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="flex shrink-0 flex-wrap items-center gap-2">{action}</div> : null}
    </div>
  );
}

export function StatCard({
  label,
  value,
  sublabel,
  icon,
  tone = "neutral",
}: {
  label: string;
  value: string | number;
  sublabel?: string;
  icon: ReactNode;
  tone?: "red" | "green" | "amber" | "info" | "neutral";
}) {
  const accentBar = {
    red: "bg-[#780107]",
    green: "bg-[#028D47]",
    amber: "bg-amber-600",
    info: "bg-sky-700",
    neutral: "bg-[#69736D]",
  }[tone];

  const iconTone = {
    red: "border-[#780107]/15 bg-[#780107]/[0.06] text-[#780107]",
    green: "border-[#028D47]/15 bg-[#028D47]/[0.06] text-[#028D47]",
    amber: "border-amber-200 bg-amber-50/70 text-amber-800",
    info: "border-sky-200 bg-sky-50/70 text-sky-800",
    neutral: "border-[#E8ECE8] bg-[#F8F9F7] text-[#202923]",
  }[tone];

  return (
    <div className="relative overflow-hidden rounded-[12px] border border-[#E8ECE8] bg-white p-4 transition-colors hover:border-[#D7DDD7] sm:p-5">
      <span aria-hidden="true" className={cn("absolute inset-y-0 left-0 w-[3px]", accentBar)} />
      <div className="flex items-start justify-between gap-3 pl-1">
        <div className="min-w-0">
          <p className="text-[12px] font-medium text-[#69736D]">{label}</p>
          <p className="mt-1.5 truncate text-[22px] font-semibold tracking-tight tabular-nums text-[#202923] sm:text-[25px]">
            {value}
          </p>
          {sublabel ? (
            <p className="mt-1 truncate text-[12px] text-[#69736D]">{sublabel}</p>
          ) : null}
        </div>
        <div
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border",
            iconTone,
          )}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

export function StatusBadge({
  label,
  variant = "neutral",
}: {
  label: string;
  variant?: "success" | "warning" | "danger" | "info" | "neutral";
}) {
  const styles = {
    success: "border-[#028D47]/20 bg-[#028D47]/[0.08] text-[#027239]",
    warning: "border-amber-300/60 bg-amber-50 text-amber-800",
    danger: "border-[#780107]/20 bg-[#780107]/[0.07] text-[#780107]",
    info: "border-sky-200 bg-sky-50 text-sky-800",
    neutral: "border-[#E8ECE8] bg-[#F7F8F6] text-[#69736D]",
  }[variant];

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-[11.5px] font-semibold whitespace-nowrap",
        styles,
      )}
    >
      {label}
    </span>
  );
}

export function TableToolbar({
  search,
  filters,
  actions,
}: {
  search?: ReactNode;
  filters?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-[12px] border border-[#E8ECE8] bg-white p-3.5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-1 flex-col gap-2.5 sm:flex-row sm:items-center">
        {search}
        {filters}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}

export function DataTable({
  children,
  minWidth = "min-w-[680px]",
}: {
  children: ReactNode;
  minWidth?: string;
}) {
  return (
    <div className="overflow-hidden rounded-[12px] border border-[#E8ECE8] bg-white">
      <div className="overflow-x-auto">
        <table className={cn("w-full border-collapse text-left text-[13px]", minWidth)}>
          {children}
        </table>
      </div>
    </div>
  );
}

export function SearchInput({
  value,
  onChange,
  placeholder = "খুঁজুন...",
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}) {
  return (
    <div className={cn("relative w-full sm:max-w-xs", className)}>
      <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#929A94]" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(inputClass, "pl-9.5")}
      />
    </div>
  );
}

export function FilterDropdown({
  value,
  onChange,
  options,
  label,
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
  label?: string;
  className?: string;
}) {
  return (
    <select
      aria-label={label || "ফিল্টার"}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={cn(inputClass, "w-full sm:w-44", className)}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}

export function FilterSelect(props: Parameters<typeof FilterDropdown>[0]) {
  return <FilterDropdown {...props} />;
}

export interface ActionMenuItem {
  label: string;
  icon?: ReactNode;
  onClick: () => void;
  tone?: "default" | "danger" | "success";
  disabled?: boolean;
}

export function ActionMenu({ items }: { items: ActionMenuItem[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative inline-block text-left">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="অ্যাকশন মেনু"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#E8ECE8] bg-white text-[#69736D] transition-colors hover:bg-[#F5F7F4] hover:text-[#202923]"
      >
        <MoreHorizontal className="h-4 w-4" />
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute right-0 z-30 mt-1.5 w-44 overflow-hidden rounded-[10px] border border-[#E8ECE8] bg-white p-1 shadow-md"
        >
          {items.map((item) => (
            <button
              key={item.label}
              type="button"
              role="menuitem"
              disabled={item.disabled}
              onClick={() => {
                setOpen(false);
                item.onClick();
              }}
              className={cn(
                "flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[12.5px] font-medium transition-colors disabled:opacity-50",
                item.tone === "danger"
                  ? "text-[#780107] hover:bg-[#780107]/[0.06]"
                  : item.tone === "success"
                    ? "text-[#028D47] hover:bg-[#028D47]/[0.06]"
                    : "text-[#202923] hover:bg-[#F5F7F4]",
              )}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function ViewModeToggle({
  value,
  onChange,
}: {
  value: "card" | "table";
  onChange: (next: "card" | "table") => void;
}) {
  return (
    <div
      className="inline-flex min-h-[42px] items-center rounded-[10px] border border-[#E8ECE8] bg-[#F8F9F7] p-1"
      role="group"
      aria-label="ভিউ মোড"
    >
      <button
        type="button"
        onClick={() => onChange("card")}
        aria-pressed={value === "card"}
        className={cn(
          "inline-flex min-h-[32px] items-center gap-1.5 rounded-lg px-3 text-[12px] font-semibold transition-colors cursor-pointer",
          value === "card"
            ? "bg-white text-[#780107] shadow-[0_1px_2px_rgba(32,41,35,0.06)]"
            : "text-[#69736D] hover:text-[#202923]",
        )}
      >
        <LayoutGrid className="h-3.5 w-3.5" />
        <span>কার্ড</span>
      </button>
      <button
        type="button"
        onClick={() => onChange("table")}
        aria-pressed={value === "table"}
        className={cn(
          "inline-flex min-h-[32px] items-center gap-1.5 rounded-lg px-3 text-[12px] font-semibold transition-colors cursor-pointer",
          value === "table"
            ? "bg-white text-[#780107] shadow-[0_1px_2px_rgba(32,41,35,0.06)]"
            : "text-[#69736D] hover:text-[#202923]",
        )}
      >
        <Table2 className="h-3.5 w-3.5" />
        <span>টেবিল</span>
      </button>
    </div>
  );
}

export function PaginationBar({
  page,
  totalPages,
  totalItems,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  totalItems?: number;
  onPageChange: (nextPage: number) => void;
}) {
  if (totalPages <= 1 && totalItems === undefined) return null;
  if (totalPages <= 1 && (totalItems ?? 0) === 0) return null;

  const pageNumbers: number[] = [];
  const start = Math.max(1, page - 1);
  const end = Math.min(totalPages, page + 1);
  for (let p = start; p <= end; p += 1) pageNumbers.push(p);

  return (
    <div className="mt-4 flex flex-col items-center justify-between gap-3 rounded-[12px] border border-[#E8ECE8] bg-white px-4 py-3 sm:flex-row">
      <p className="text-[12px] font-medium text-[#69736D]">
        পৃষ্ঠা <span className="font-semibold text-[#202923]">{toBengaliDigits(page)}</span> /{" "}
        {toBengaliDigits(totalPages)}
        {typeof totalItems === "number" ? (
          <span className="ml-2 text-[#929A94]">• মোট {toBengaliDigits(totalItems)}টি রেকর্ড</span>
        ) : null}
      </p>
      {totalPages > 1 ? (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[#E8ECE8] bg-white px-2.5 text-[12px] font-semibold text-[#202923] transition-colors hover:bg-[#F5F7F4] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>পূর্ববর্তী</span>
          </button>
          {pageNumbers.map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => onPageChange(num)}
              className={cn(
                "inline-flex h-[34px] min-w-[34px] items-center justify-center rounded-lg border px-2 text-[12px] font-semibold transition-colors cursor-pointer",
                num === page
                  ? "border-[#780107] bg-[#780107] text-white"
                  : "border-[#E8ECE8] bg-white text-[#69736D] hover:bg-[#F5F7F4] hover:text-[#202923]",
              )}
            >
              {toBengaliDigits(num)}
            </button>
          ))}
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[#E8ECE8] bg-white px-2.5 text-[12px] font-semibold text-[#202923] transition-colors hover:bg-[#F5F7F4] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            <span>পরবর্তী</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : null}
    </div>
  );
}

export function LoadingSkeleton({ rows: _rows = 4 }: { rows?: number }) {
  void _rows;
  return (
    <div className="flex min-h-[220px] items-center justify-center rounded-[12px] border border-[#E8ECE8] bg-white p-6">
      <div className="flex items-center gap-2.5 text-[13px] font-semibold text-[#780107]">
        <Loader2 className="h-5 w-5 animate-spin" />
        <span>লোড হচ্ছে...</span>
      </div>
    </div>
  );
}

export const LoadingState = LoadingSkeleton;

export function EmptyState({
  title = "কোনো তথ্য পাওয়া যায়নি",
  description = "নতুন তথ্য যোগ করলে এখানে প্রদর্শিত হবে।",
  action,
}: {
  title?: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-[12px] border border-dashed border-[#E8ECE8] bg-white px-6 py-12 text-center">
      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-[10px] border border-[#E8ECE8] bg-[#F8F9F7] text-[#69736D]">
        <Inbox className="h-5 w-5" />
      </div>
      <h3 className="text-[14px] font-semibold text-[#202923]">{title}</h3>
      <p className="mt-1 max-w-sm text-[12.5px] text-[#69736D]">{description}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

export function ErrorState({
  title = "তথ্য লোড করতে সমস্যা হয়েছে",
  description,
  onRetry,
}: {
  title?: string;
  description?: string;
  onRetry?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-[12px] border border-[#780107]/20 bg-white px-6 py-10 text-center">
      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#780107]/[0.08] text-[#780107]">
        <AlertTriangle className="h-5 w-5" />
      </div>
      <h3 className="text-[14px] font-semibold text-[#202923]">{title}</h3>
      {description ? <p className="mt-1 max-w-md text-[12.5px] text-[#69736D]">{description}</p> : null}
      {onRetry ? (
        <SecondaryButton onClick={onRetry} className="mt-4">
          <RefreshCw className="h-4 w-4" />
          <span>আবার চেষ্টা করুন</span>
        </SecondaryButton>
      ) : null}
    </div>
  );
}

export function Modal({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#202923]/40 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-[14px] border border-[#E8ECE8] bg-white p-5 shadow-lg sm:rounded-[14px] sm:p-6">
        <div className="mb-5 flex items-center justify-between border-b border-[#E8ECE8] pb-3.5">
          <h2 className="text-[17px] font-semibold text-[#202923]">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="বন্ধ করুন"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#69736D] transition-colors hover:bg-[#F5F7F4] hover:text-[#202923] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function DetailsDrawer({
  open,
  title,
  subtitle,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#202923]/40"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-[#E8ECE8] bg-white shadow-xl">
        <div className="flex items-start justify-between gap-3 border-b border-[#E8ECE8] px-5 py-4">
          <div className="min-w-0">
            <h2 className="truncate text-[17px] font-semibold text-[#202923]">{title}</h2>
            {subtitle ? <p className="mt-0.5 truncate text-[12px] text-[#69736D]">{subtitle}</p> : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="বন্ধ করুন"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#69736D] transition-colors hover:bg-[#F5F7F4] hover:text-[#202923] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  );
}

export function ConfirmationDialog({
  open,
  title,
  description,
  confirmLabel = "নিশ্চিত করুন",
  cancelLabel = "বাতিল",
  loading = false,
  onConfirm,
  onClose,
}: {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  loading?: boolean;
  onConfirm: () => void;
  onClose: () => void;
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#202923]/40 p-4"
      role="alertdialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="w-full max-w-md rounded-[14px] border border-[#E8ECE8] bg-white p-6 shadow-lg">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#780107]/[0.08] text-[#780107]">
            <Trash2 className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-[15px] font-semibold text-[#202923]">{title}</h3>
            <p className="mt-1 text-[13px] leading-relaxed text-[#69736D]">{description}</p>
          </div>
        </div>
        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <SecondaryButton type="button" onClick={onClose} disabled={loading}>
            {cancelLabel}
          </SecondaryButton>
          <PrimaryButton type="button" onClick={onConfirm} disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            <span>{confirmLabel}</span>
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}

export function ImageUploadField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder?: UploadFolder;
}) {
  const [uploading, setUploading] = useState(false);
  const pushToast = useAdminStore((s) => s.pushToast);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadAdminImage(file);
      onChange(url);
      pushToast({ title: "ছবি আপলোড সম্পন্ন হয়েছে", variant: "success" });
    } catch (err) {
      pushToast({
        title: "ছবি আপলোড ব্যর্থ হয়েছে",
        description: extractApiErrorMessage(err),
        variant: "error",
      });
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-[12px] font-semibold text-[#202923]">{label}</label>
      {value ? (
        <div className="flex flex-col gap-3 rounded-[10px] border border-[#E8ECE8] bg-[#F8F9F7] p-3 sm:flex-row sm:items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt={label}
            className="h-20 w-20 shrink-0 rounded-[10px] border border-[#E8ECE8] bg-white object-cover"
          />
          <div className="flex flex-1 flex-wrap items-center gap-2">
            <label className="inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-2 rounded-[10px] border border-[#E8ECE8] bg-white px-3.5 py-2 text-[12px] font-semibold text-[#202923] transition-colors hover:border-[#780107]/40 hover:text-[#780107]">
              {uploading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Upload className="h-3.5 w-3.5" />
              )}
              <span>{uploading ? "আপলোড হচ্ছে..." : "ছবি পরিবর্তন করুন"}</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleFile}
                disabled={uploading}
                className="hidden"
              />
            </label>
            <button
              type="button"
              onClick={() => onChange("")}
              className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-[10px] border border-[#780107]/20 bg-white px-3.5 py-2 text-[12px] font-semibold text-[#780107] hover:bg-[#780107]/[0.05] cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>মুছুন</span>
            </button>
          </div>
        </div>
      ) : (
        <label className="flex min-h-[96px] w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-[10px] border border-dashed border-[#D3DAD3] bg-[#F8F9F7] px-4 py-5 text-center transition-colors hover:border-[#780107]/45 hover:bg-[#780107]/[0.02]">
          <div className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#E8ECE8] bg-white text-[#780107]">
            {uploading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Upload className="h-5 w-5" />}
          </div>
          <div>
            <p className="text-[12.5px] font-semibold text-[#202923]">
              {uploading ? "ছবি আপলোড হচ্ছে, অনুগ্রহ করে অপেক্ষা করুন..." : "ছবি আপলোড করতে ক্লিক করুন"}
            </p>
            <p className="mt-0.5 text-[11px] text-[#69736D]">
              JPG, PNG, WEBP বা GIF (সর্বোচ্চ ১০ মেগাবাইট)
            </p>
          </div>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={handleFile}
            disabled={uploading}
            className="hidden"
          />
        </label>
      )}
    </div>
  );
}

export const ImageUploader = ImageUploadField;

export function ToastList() {
  const toasts = useAdminStore((s) => s.toasts);
  const dismissToast = useAdminStore((s) => s.dismissToast);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed right-4 bottom-4 left-4 z-50 flex flex-col gap-2 sm:left-auto sm:w-full sm:max-w-sm">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={cn(
            "flex items-start gap-3 rounded-[12px] border bg-white p-3.5 shadow-md",
            t.variant === "success" && "border-[#028D47]/30",
            t.variant === "error" && "border-[#780107]/30",
            t.variant === "info" && "border-[#E8ECE8]",
          )}
        >
          {t.variant === "success" ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#028D47]" />
          ) : t.variant === "error" ? (
            <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#780107]" />
          ) : (
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#202923]" />
          )}
          <div className="min-w-0 flex-1">
            <p className="text-[12.5px] font-semibold text-[#202923]">{t.title}</p>
            {t.description ? <p className="mt-0.5 text-[12px] text-[#69736D]">{t.description}</p> : null}
          </div>
          <button
            type="button"
            onClick={() => dismissToast(t.id)}
            aria-label="বন্ধ করুন"
            className="text-[#929A94] hover:text-[#202923] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
