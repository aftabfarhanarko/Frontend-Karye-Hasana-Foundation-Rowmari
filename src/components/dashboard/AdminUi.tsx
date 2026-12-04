"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import { CheckCircle2, Info, Loader2, Upload, X, XCircle } from "lucide-react";
import { adminUploadsApi, type UploadFolder } from "@/lib/api/admin";
import { extractApiErrorMessage } from "@/lib/api/client";
import { useAdminStore } from "@/store/use-admin-store";
import { cn } from "@/lib/utils/cn";

export const inputClass =
  "w-full rounded-lg border border-[#DCE5DF] bg-white px-3.5 py-2.5 text-sm text-[#202923] placeholder:text-[#8B9790] focus:border-[#078747] focus:outline-none focus:ring-2 focus:ring-[#078747]/15";

export const textareaClass =
  "w-full rounded-lg border border-[#DCE5DF] bg-white px-3.5 py-2.5 text-sm text-[#202923] placeholder:text-[#8B9790] focus:border-[#078747] focus:outline-none focus:ring-2 focus:ring-[#078747]/15";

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
      <div>
        <h1 className="text-xl font-extrabold text-[#202923] sm:text-2xl">{title}</h1>
        {description ? <p className="mt-1 text-sm text-[#68746C]">{description}</p> : null}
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
  tone = "green",
}: {
  label: string;
  value: string | number;
  sublabel?: string;
  icon: ReactNode;
  tone?: "green" | "amber" | "burgundy" | "slate";
}) {
  const toneClass = {
    green: "bg-[#078747]/10 text-[#078747]",
    amber: "bg-amber-50 text-amber-700",
    burgundy: "bg-[#7A1F2B]/10 text-[#7A1F2B]",
    slate: "bg-slate-100 text-slate-700",
  }[tone];

  return (
    <div className="rounded-xl border border-[#DCE5DF] bg-white p-5 shadow-xs">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#68746C]">{label}</p>
          <p className="mt-1.5 text-2xl font-extrabold text-[#202923]">{value}</p>
          {sublabel ? <p className="mt-1 text-xs text-[#68746C]">{sublabel}</p> : null}
        </div>
        <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", toneClass)}>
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
    success: "bg-emerald-50 text-emerald-700 border-emerald-200",
    warning: "bg-amber-50 text-amber-700 border-amber-200",
    danger: "bg-rose-50 text-rose-700 border-rose-200",
    info: "bg-sky-50 text-sky-700 border-sky-200",
    neutral: "bg-slate-100 text-slate-700 border-slate-200",
  }[variant];

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold",
        styles,
      )}
    >
      {label}
    </span>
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#DCE5DF] bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between border-b border-[#DCE5DF] pb-3">
          <h2 className="text-lg font-extrabold text-[#202923]">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#68746C] hover:bg-[#F8FAF8] hover:text-[#202923] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function ImageUploadField({
  label,
  value,
  onChange,
  folder,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder: UploadFolder;
}) {
  const [uploading, setUploading] = useState(false);
  const pushToast = useAdminStore((s) => s.pushToast);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await adminUploadsApi.uploadImage(file, folder);
      onChange(res.url);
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
      <label className="block text-xs font-bold text-[#35453C]">{label}</label>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://... বা ফাইল আপলোড করুন"
          className={inputClass}
        />
        <label className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3.5 py-2.5 text-xs font-bold text-[#078747] hover:bg-[#078747]/10">
          {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
          <span>{uploading ? "আপলোড..." : "আপলোড"}</span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={handleFile}
            disabled={uploading}
            className="hidden"
          />
        </label>
      </div>
    </div>
  );
}

export function ToastList() {
  const toasts = useAdminStore((s) => s.toasts);
  const dismissToast = useAdminStore((s) => s.dismissToast);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed right-4 bottom-4 z-50 flex w-full max-w-sm flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={cn(
            "flex items-start gap-3 rounded-xl border bg-white p-3.5 shadow-lg",
            t.variant === "success" && "border-emerald-200",
            t.variant === "error" && "border-rose-200",
            t.variant === "info" && "border-[#DCE5DF]",
          )}
        >
          {t.variant === "success" ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
          ) : t.variant === "error" ? (
            <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
          ) : (
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#078747]" />
          )}
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-[#202923]">{t.title}</p>
            {t.description ? (
              <p className="mt-0.5 text-xs text-[#68746C]">{t.description}</p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={() => dismissToast(t.id)}
            className="text-[#8B9790] hover:text-[#202923] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
