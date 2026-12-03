"use client";

import type { ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";

interface FormDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  size?: "md" | "lg" | "xl";
}

const WIDTH_CLASS = {
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-3xl",
} as const;

export function FormDrawer({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  size = "lg",
}: FormDrawerProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[1px]" />
        <Dialog.Content
          aria-describedby={description ? undefined : undefined}
          className={`fixed inset-y-0 right-0 z-50 flex w-full ${WIDTH_CLASS[size]} flex-col border-l border-[#DCE5DF] bg-white shadow-2xl focus:outline-none`}
        >
          <div className="flex items-start justify-between gap-4 border-b border-[#DCE5DF] px-5 py-4 sm:px-6">
            <div className="min-w-0">
              <Dialog.Title className="text-lg font-extrabold text-[#202923]">
                {title}
              </Dialog.Title>
              {description ? (
                <Dialog.Description className="mt-0.5 text-xs text-[#68746C] sm:text-sm">
                  {description}
                </Dialog.Description>
              ) : null}
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="ড্রয়ার বন্ধ করুন"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] text-[#202923] hover:bg-[#EAF1EC] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">{children}</div>

          {footer ? (
            <div className="border-t border-[#DCE5DF] bg-[#F8FAF8] px-5 py-3.5 sm:px-6">
              {footer}
            </div>
          ) : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
