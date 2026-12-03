"use client";

import { useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { useUiStore } from "@/store/use-ui-store";
import { cn } from "@/lib/utils/cn";

export function BackToTop() {
  const visible = useUiStore((s) => s.showBackToTop);
  const setVisible = useUiStore((s) => s.setShowBackToTop);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [setVisible]);

  const scrollToTop = () => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="পৃষ্ঠার উপরে ফিরে যান"
      className={cn(
        "fixed right-5 bottom-5 z-40 flex h-11 w-11 items-center justify-center rounded-lg bg-[#078747] text-white shadow-lg transition-all duration-200 hover:bg-[#064B36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#790208] cursor-pointer",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
