"use client";

import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Inbox,
  Info,
  LayoutGrid,
  Loader2,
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
import { cn } from "@/lib/utils/cn";

export const inputClass =
  "min-h-[44px] w-full rounded-xl border border-[#E8EAED] bg-white px-3.5 py-2.5 text-sm text-[#17202A] placeholder:text-[#687385]/70 transition focus:border-[#B42332] focus:outline-none focus:ring-3 focus:ring-[#B42332]/10";

export const textareaClass =
  "w-full rounded-xl border border-[#E8EAED] bg-white px-3.5 py-2.5 text-sm text-[#17202A] placeholder:text-[#687385]/70 transition focus:border-[#B42332] focus:outline-none focus:ring-3 focus:ring-[#B42332]/10";

export function PrimaryButton({
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={cn(
        "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#B42332] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#981D2A] focus:outline-none focus:ring-3 focus:ring-[#B42332]/20 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer",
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
        "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#E8EAED] bg-white px-4 py-2.5 text-sm font-semibold text-[#17202A] transition hover:bg-[#F7F8FA] focus:outline-none focus:ring-3 focus:ring-[#17202A]/10 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function FormInput({
  label,
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label?: string }) {
  return (
    <div>
      {label ? (
        <label className="mb-1.5 block text-xs font-semibold text-[#17202A]">{label}</label>
      ) : null}
      <input {...props} className={cn(inputClass, className)} />
    </div>
  );
}

export function FormTextarea({
  label,
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string }) {
  return (
    <div>
      {label ? (
        <label className="mb-1.5 block text-xs font-semibold text-[#17202A]">{label}</label>
      ) : null}
      <textarea {...props} className={cn(textareaClass, className)} />
    </div>
  );
}

export function FormSelect({
  label,
  className,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { label?: string }) {
  return (
    <div>
      {label ? (
        <label className="mb-1.5 block text-xs font-semibold text-[#17202A]">{label}</label>
      ) : null}
      <select {...props} className={cn(inputClass, className)}>
        {children}
      </select>
    </div>
  );
}

export function PageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-xl font-bold tracking-tight text-[#17202A] sm:text-2xl">{title}</h1>
        {description ? (
          <p className="mt-1 text-sm text-[#687385]">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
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
  tone?: "red" | "green" | "amber" | "neutral";
}) {
  const toneClass = {
    red: "bg-[#B42332]/10 text-[#B42332]",
    green: "bg-[#176B45]/10 text-[#176B45]",
    amber: "bg-amber-50 text-amber-700",
    neutral: "bg-[#F7F8FA] text-[#17202A]",
  }[tone];

  return (
    <div className="rounded-2xl border border-[#E8EAED] bg-white p-5 shadow-[0_1px_2px_rgba(23,32,42,0.04)] transition hover:border-[#E8EAED]/80">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-[#687385]">{label}</p>
          <p className="mt-2 truncate text-2xl font-bold tracking-tight text-[#17202A]">
            {value}
          </p>
          {sublabel ? (
            <p className="mt-1 truncate text-xs text-[#687385]">{sublabel}</p>
          ) : null}
        </div>
        <div
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
            toneClass,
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
    success: "border-[#176B45]/20 bg-[#176B45]/10 text-[#176B45]",
    warning: "border-amber-200 bg-amber-50 text-amber-700",
    danger: "border-[#B42332]/20 bg-[#B42332]/10 text-[#B42332]",
    info: "border-sky-200 bg-sky-50 text-sky-700",
    neutral: "border-[#E8EAED] bg-[#F7F8FA] text-[#687385]",
  }[variant];

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold",
        styles,
      )}
    >
      {label}
    </span>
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
    <div className={cn("relative w-full sm:w-72", className)}>
      <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#687385]" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(inputClass, "pl-10")}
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
      className={cn(inputClass, "w-full sm:w-48", className)}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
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
      className="inline-flex min-h-[44px] items-center rounded-xl border border-[#E8EAED] bg-white p-1"
      role="group"
      aria-label="ভিউ মোড"
    >
      <button
        type="button"
        onClick={() => onChange("card")}
        aria-pressed={value === "card"}
        className={cn(
          "inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition cursor-pointer",
          value === "card"
            ? "bg-[#B42332] text-white"
            : "text-[#687385] hover:text-[#17202A]",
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
          "inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition cursor-pointer",
          value === "table"
            ? "bg-[#B42332] text-white"
            : "text-[#687385] hover:text-[#17202A]",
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
  onPageChange,
}: {
  page: number;
  totalPages: number;
  onPageChange: (nextPage: number) => void;
}) {
  if (totalPages <= 1) return null;
  return (
    <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-[#E8EAED] bg-white px-4 py-3">
      <p className="text-xs font-medium text-[#687385]">
        পৃষ্ঠা <span className="font-bold text-[#17202A]">{page}</span> / {totalPages}
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[#E8EAED] bg-white px-3 text-xs font-semibold text-[#17202A] hover:bg-[#F7F8FA] disabled:opacity-40 cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>পূর্ববর্তী</span>
        </button>
        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[#E8EAED] bg-white px-3 text-xs font-semibold text-[#17202A] hover:bg-[#F7F8FA] disabled:opacity-40 cursor-pointer"
        >
          <span>পরবর্তী</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export function LoadingSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div className="space-y-3 rounded-2xl border border-[#E8EAED] bg-white p-5">
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="h-12 w-full animate-pulse rounded-xl bg-[#F7F8FA]"
        />
      ))}
    </div>
  );
}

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
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E8EAED] bg-white px-6 py-12 text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F7F8FA] text-[#687385]">
        <Inbox className="h-6 w-6" />
      </div>
      <h3 className="text-sm font-bold text-[#17202A]">{title}</h3>
      <p className="mt-1 max-w-sm text-xs text-[#687385]">{description}</p>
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
    <div className="flex flex-col items-center justify-center rounded-2xl border border-[#B42332]/20 bg-white px-6 py-10 text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#B42332]/10 text-[#B42332]">
        <AlertTriangle className="h-6 w-6" />
      </div>
      <h3 className="text-sm font-bold text-[#17202A]">{title}</h3>
      {description ? (
        <p className="mt-1 max-w-md text-xs text-[#687385]">{description}</p>
      ) : null}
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
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#17202A]/45 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-[#E8EAED] bg-white p-5 shadow-xl sm:rounded-2xl sm:p-6">
        <div className="mb-5 flex items-center justify-between border-b border-[#E8EAED] pb-3.5">
          <h2 className="text-lg font-bold text-[#17202A]">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="বন্ধ করুন"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#687385] hover:bg-[#F7F8FA] hover:text-[#17202A] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#17202A]/45 p-4"
      role="alertdialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="w-full max-w-md rounded-2xl border border-[#E8EAED] bg-white p-6 shadow-xl">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B42332]/10 text-[#B42332]">
            <Trash2 className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[#17202A]">{title}</h3>
            <p className="mt-1 text-sm text-[#687385]">{description}</p>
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
      <label className="block text-xs font-semibold text-[#17202A]">{label}</label>
      {value ? (
        <div className="flex flex-col gap-3 rounded-xl border border-[#E8EAED] bg-[#F7F8FA] p-3 sm:flex-row sm:items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt={label}
            className="h-20 w-20 shrink-0 rounded-xl border border-[#E8EAED] bg-white object-cover"
          />
          <div className="flex flex-1 flex-wrap items-center gap-2">
            <label className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#E8EAED] bg-white px-3.5 py-2 text-xs font-semibold text-[#17202A] transition hover:border-[#B42332]/40 hover:text-[#B42332]">
              {uploading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Upload className="h-4 w-4" />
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
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-[#B42332]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#B42332] hover:bg-[#B42332]/5 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>মুছুন</span>
            </button>
          </div>
        </div>
      ) : (
        <label className="flex min-h-[96px] w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#E8EAED] bg-[#F7F8FA] px-4 py-5 text-center transition hover:border-[#B42332]/50 hover:bg-[#B42332]/[0.02]">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#B42332] shadow-xs">
            {uploading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Upload className="h-5 w-5" />
            )}
          </div>
          <div>
            <p className="text-xs font-semibold text-[#17202A]">
              {uploading ? "ছবি আপলোড হচ্ছে, অনুগ্রহ করে অপেক্ষা করুন..." : "ছবি আপলোড করতে ক্লিক করুন"}
            </p>
            <p className="mt-0.5 text-[11px] text-[#687385]">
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
            "flex items-start gap-3 rounded-2xl border bg-white p-4 shadow-lg",
            t.variant === "success" && "border-[#176B45]/30",
            t.variant === "error" && "border-[#B42332]/30",
            t.variant === "info" && "border-[#E8EAED]",
          )}
        >
          {t.variant === "success" ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#176B45]" />
          ) : t.variant === "error" ? (
            <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B42332]" />
          ) : (
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#17202A]" />
          )}
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-[#17202A]">{t.title}</p>
            {t.description ? (
              <p className="mt-0.5 text-xs text-[#687385]">{t.description}</p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={() => dismissToast(t.id)}
            aria-label="বন্ধ করুন"
            className="text-[#687385] hover:text-[#17202A] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
