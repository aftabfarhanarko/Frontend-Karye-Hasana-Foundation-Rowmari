"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { HeartHandshake, Menu, Phone, UserPlus, X } from "lucide-react";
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
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E5DED9] bg-white text-[#790208] transition-colors hover:bg-[#790208]/8 lg:hidden cursor-pointer"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[#58030B]/55 backdrop-blur-[2px] transition-opacity" />
        <Dialog.Content
          id="mobile-nav-drawer"
          aria-describedby={undefined}
          className="fixed inset-y-0 right-0 z-50 flex w-[min(84vw,22rem)] flex-col bg-white shadow-2xl focus:outline-none"
        >
          <div className="flex items-center justify-between border-b border-[#E5DED9] px-5 py-4">
            <Dialog.Title className="text-base font-bold text-[#58030B]">
              {SITE_BRAND.fullNameBn}
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="মেনু বন্ধ করুন"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#1F1718] hover:bg-[#790208]/8 cursor-pointer"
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
                        "flex min-h-[46px] items-center justify-between rounded-lg px-4 py-2.5 text-base font-semibold transition-colors",
                        isActive
                          ? "border-l-4 border-[#790208] bg-[#790208]/8 text-[#790208]"
                          : "text-[#1F1718] hover:bg-[#F8F5F2] hover:text-[#790208]",
                      )}
                    >
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 space-y-2.5 border-t border-[#E5DED9] pt-5">
              <Button asChild variant="primary" size="md" className="w-full">
                <Link href="/donate" onClick={() => onOpenChange(false)}>
                  <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                  <span>এখনই অনুদান দিন</span>
                </Link>
              </Button>
              <Button asChild variant="outline" size="md" className="w-full">
                <Link href="/donors" onClick={() => onOpenChange(false)}>
                  <UserPlus className="h-4 w-4" aria-hidden="true" />
                  <span>দাতা সদস্য হন</span>
                </Link>
              </Button>
              <a
                href={`tel:${SITE_BRAND.phone.replace(/\s+/g, "")}`}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#E5DED9] px-4 py-2 text-sm font-medium text-[#58030B] hover:bg-[#F8F5F2]"
              >
                <Phone className="h-4 w-4 text-[#038D48]" aria-hidden="true" />
                <span>{SITE_BRAND.phone}</span>
              </a>
            </div>
          </nav>

          <div className="border-t border-[#E5DED9] bg-[#F8F5F2] px-5 py-3.5 text-xs text-[#665B5C]">
            {SITE_BRAND.taglineBn}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
