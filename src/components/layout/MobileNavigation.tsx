"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { HeartHandshake, Menu, Phone, X } from "lucide-react";
import { PRIMARY_NAV_ITEMS, SITE_BRAND } from "@/constants/site";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

interface MobileNavigationProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MobileNavigation({ open, onOpenChange }: MobileNavigationProps) {
  const pathname = usePathname();

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label="নেভিগেশন মেনু খুলুন"
          aria-expanded={open}
          aria-controls="mobile-nav-drawer"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#dce5df] bg-white text-[#064B36] transition-colors hover:bg-[#078747]/10 lg:hidden cursor-pointer"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[#032D23]/60 backdrop-blur-[2px] transition-opacity" />
        <Dialog.Content
          id="mobile-nav-drawer"
          aria-describedby={undefined}
          className="fixed inset-y-0 right-0 z-50 flex w-[min(84vw,22rem)] flex-col bg-white shadow-2xl focus:outline-none"
        >
          <div className="flex items-center justify-between border-b border-[#dce5df] px-5 py-4">
            <Dialog.Title className="text-base font-bold text-[#032D23]">
              {SITE_BRAND.shortName} মেনু
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="মেনু বন্ধ করুন"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#202923] hover:bg-[#078747]/10 cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          <nav aria-label="মোবাইল নেভিগেশন" className="flex-1 overflow-y-auto px-4 py-5">
            <ul className="space-y-1.5">
              {PRIMARY_NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => onOpenChange(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex min-h-[46px] items-center justify-between rounded-xl px-4 py-2.5 text-base font-semibold transition-colors",
                        isActive
                          ? "bg-[#078747]/12 text-[#064B36] border-l-4 border-[#078747]"
                          : "text-[#202923] hover:bg-[#F8FAF8] hover:text-[#078747]",
                      )}
                    >
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 border-t border-[#dce5df] pt-5 space-y-3">
              <Button asChild variant="primary" size="md" className="w-full">
                <Link href="/donate" onClick={() => onOpenChange(false)}>
                  <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                  এখনই অনুদান দিন
                </Link>
              </Button>
              <a
                href={`tel:${SITE_BRAND.phone.replace(/\s+/g, "")}`}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#dce5df] px-4 py-2 text-sm font-medium text-[#064B36] hover:bg-[#F8FAF8]"
              >
                <Phone className="h-4 w-4 text-[#078747]" aria-hidden="true" />
                <span>{SITE_BRAND.phone}</span>
              </a>
            </div>
          </nav>

          <div className="border-t border-[#dce5df] bg-[#F8FAF8] px-5 py-3.5 text-xs text-[#68746C]">
            {SITE_BRAND.fullNameBn}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
