"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Check, Download, PlusSquare, Share, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
  prompt: () => Promise<void>;
}

interface NavigatorWithPwa extends Navigator {
  standalone?: boolean;
  getInstalledRelatedApps?: () => Promise<Array<{ platform?: string; url?: string }>>;
}

interface WindowWithPwa extends Window {
  __kjfrDeferredPrompt?: BeforeInstallPromptEvent | null;
  __kjfrAppInstalled?: boolean;
}

const DISMISS_STORAGE_KEY = "kjfr_pwa_prompt_dismissed_at";
const INSTALLED_STORAGE_KEY = "kjfr_pwa_installed";
const DISMISS_COOLDOWN_MS = 14 * 24 * 60 * 60 * 1000; // 14 days
const SHOW_DELAY_MS = 1500;

function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors in restricted/private contexts
  }
}

function isStandaloneMode(): boolean {
  if (typeof window === "undefined") return false;
  const nav = window.navigator as NavigatorWithPwa;
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    nav.standalone === true ||
    document.referrer.startsWith("android-app://")
  );
}

function isIosSafariBrowser(): boolean {
  if (typeof window === "undefined") return false;
  const ua = window.navigator.userAgent;
  const isIosDevice =
    /iphone|ipad|ipod/i.test(ua) ||
    (window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1);
  if (!isIosDevice) return false;

  const isOtherIosBrowser = /crios|fxios|edgios|opios|duckduckgo/i.test(ua);
  const isSafari = /safari/i.test(ua);
  return isSafari && !isOtherIosBrowser;
}

function isPromptSuppressed(): boolean {
  if (readStorage(INSTALLED_STORAGE_KEY) === "true") {
    return true;
  }
  const dismissedAtRaw = readStorage(DISMISS_STORAGE_KEY);
  if (!dismissedAtRaw) return false;
  const dismissedAt = Number(dismissedAtRaw);
  if (!Number.isFinite(dismissedAt)) return false;
  return Date.now() - dismissedAt < DISMISS_COOLDOWN_MS;
}

export function PwaManager() {
  const pathname = usePathname();
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showIosGuide, setShowIosGuide] = useState(false);
  const [isReadyToShow, setIsReadyToShow] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isInstalling, setIsInstalling] = useState(false);
  const interactionTriggeredRef = useRef(false);

  // Register production service worker cleanly without interfering with next dev HMR
  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) {
      return;
    }

    if (process.env.NODE_ENV !== "production") {
      navigator.serviceWorker
        .getRegistrations()
        .then((registrations) => {
          for (const reg of registrations) {
            void reg.unregister();
          }
        })
        .catch(() => {});
      return;
    }

    const isSecureContext =
      window.location.protocol === "https:" ||
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1";

    if (!isSecureContext) {
      return;
    }

    navigator.serviceWorker
      .register("/sw.js", { scope: "/" })
      .then((registration) => {
        registration.update().catch(() => {});
      })
      .catch(() => {});
  }, []);

  // Detect standalone/installed state & listen for install events
  useEffect(() => {
    if (typeof window === "undefined") return;

    const win = window as WindowWithPwa;

    const checkInstalled = async () => {
      if (isStandaloneMode() || win.__kjfrAppInstalled) {
        setIsInstalled(true);
        return;
      }

      const nav = window.navigator as NavigatorWithPwa;
      if (typeof nav.getInstalledRelatedApps === "function") {
        try {
          const apps = await nav.getInstalledRelatedApps();
          if (apps.length > 0) {
            setIsInstalled(true);
            writeStorage(INSTALLED_STORAGE_KEY, "true");
            return;
          }
        } catch {
          // Ignore unsupported platform errors
        }
      }

      if (isPromptSuppressed()) {
        setIsInstalled(true);
        return;
      }

      if (win.__kjfrDeferredPrompt) {
        setDeferredPrompt(win.__kjfrDeferredPrompt);
      }

      if (isIosSafariBrowser()) {
        setShowIosGuide(true);
      }
    };

    void checkInstalled();

    const mediaQuery = window.matchMedia("(display-mode: standalone)");
    const handleDisplayModeChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsInstalled(true);
        setDeferredPrompt(null);
        setShowIosGuide(false);
      }
    };

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      if (isStandaloneMode() || isPromptSuppressed()) {
        return;
      }
      const promptEvent = event as BeforeInstallPromptEvent;
      win.__kjfrDeferredPrompt = promptEvent;
      setDeferredPrompt(promptEvent);
    };

    const handleEarlyPromptReady = () => {
      if (isStandaloneMode() || isPromptSuppressed()) {
        return;
      }
      if (win.__kjfrDeferredPrompt) {
        setDeferredPrompt(win.__kjfrDeferredPrompt);
      }
    };

    const handleAppInstalled = () => {
      writeStorage(INSTALLED_STORAGE_KEY, "true");
      win.__kjfrDeferredPrompt = null;
      win.__kjfrAppInstalled = true;
      setIsInstalled(true);
      setDeferredPrompt(null);
      setShowIosGuide(false);
    };

    mediaQuery.addEventListener("change", handleDisplayModeChange);
    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("kjfr:pwa-prompt-ready", handleEarlyPromptReady);
    window.addEventListener("appinstalled", handleAppInstalled);
    window.addEventListener("kjfr:pwa-installed", handleAppInstalled);

    return () => {
      mediaQuery.removeEventListener("change", handleDisplayModeChange);
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("kjfr:pwa-prompt-ready", handleEarlyPromptReady);
      window.removeEventListener("appinstalled", handleAppInstalled);
      window.removeEventListener("kjfr:pwa-installed", handleAppInstalled);
    };
  }, []);

  // Delay or user-interaction gate before revealing prompt
  useEffect(() => {
    if (typeof window === "undefined" || isInstalled) return;
    if (!deferredPrompt && !showIosGuide) return;

    const timer = window.setTimeout(() => {
      setIsReadyToShow(true);
    }, SHOW_DELAY_MS);

    const handleInteraction = () => {
      if (interactionTriggeredRef.current) return;
      interactionTriggeredRef.current = true;
      window.setTimeout(() => {
        setIsReadyToShow(true);
      }, 300);
    };

    const handleScroll = () => {
      if (window.scrollY > 120) {
        handleInteraction();
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("pointerdown", handleInteraction, { passive: true, once: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pointerdown", handleInteraction);
    };
  }, [deferredPrompt, showIosGuide, isInstalled]);

  const handleDismiss = useCallback(() => {
    writeStorage(DISMISS_STORAGE_KEY, String(Date.now()));
    setDeferredPrompt(null);
    setShowIosGuide(false);
    setIsReadyToShow(false);
  }, []);

  const handleNativeInstall = useCallback(async () => {
    if (!deferredPrompt || isInstalling) return;
    setIsInstalling(true);
    try {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === "accepted") {
        writeStorage(INSTALLED_STORAGE_KEY, "true");
        setIsInstalled(true);
      } else {
        writeStorage(DISMISS_STORAGE_KEY, String(Date.now()));
      }
    } catch {
      // Ignore if browser cancels prompt
    } finally {
      setIsInstalling(false);
      setDeferredPrompt(null);
      setIsReadyToShow(false);
    }
  }, [deferredPrompt, isInstalling]);

  // Do not interrupt admin dashboard, login, or offline screens
  const isSuppressedRoute =
    pathname?.startsWith("/dashboard") ||
    pathname?.startsWith("/login") ||
    pathname?.startsWith("/offline");

  if (isInstalled || !isReadyToShow || isSuppressedRoute) {
    return null;
  }

  // Native Android / Chromium prompt
  if (deferredPrompt) {
    return (
      <aside
        aria-label="Install App"
        className="fixed right-3 bottom-[calc(0.875rem+env(safe-area-inset-bottom))] z-50 w-[min(calc(100vw-1.5rem),340px)] rounded-2xl border border-[#E8ECE8] bg-white p-4 shadow-[0_14px_40px_rgba(32,41,35,0.12)] sm:right-6 sm:bottom-6 sm:w-[390px] sm:p-5"
      >
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E8ECE8] bg-[#F8F9F7] p-1.5 sm:h-12 sm:w-12">
            <Image
              src="/icons/icon-192x192.png"
              alt="KJFR App Icon"
              width={40}
              height={40}
              className="h-full w-full object-contain"
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <h2 className="text-[15px] font-semibold leading-snug text-[#202923]">
                KJFR অ্যাপ ইনস্টল করুন
              </h2>
              <button
                type="button"
                onClick={handleDismiss}
                aria-label="ইনস্টল প্রম্পট বন্ধ করুন"
                className="-mt-1 -mr-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[#929A94] transition-colors hover:bg-[#F5F7F4] hover:text-[#202923] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[#69736D]">
              আরও দ্রুত ও সহজ অভিজ্ঞতার জন্য KJFR অ্যাপটি ইনস্টল করুন। আপনার মোবাইলের হোম
              স্ক্রিন থেকেই সরাসরি আমাদের মানবসেবামূলক কার্যক্রম ব্যবহার করুন।
            </p>
          </div>
        </div>

        <div className="mt-3.5 flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleNativeInstall}
            disabled={isInstalling}
            className="font-en inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#780107] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#5D0105] disabled:opacity-60 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isInstalling ? "Installing..." : "Install App"}</span>
          </button>
          <button
            type="button"
            onClick={handleDismiss}
            className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-[#E8ECE8] bg-white px-4 py-2 text-xs font-medium text-[#69736D] transition-colors hover:bg-[#F5F7F4] hover:text-[#202923] cursor-pointer"
          >
            পরে দেখব
          </button>
        </div>
      </aside>
    );
  }

  // iOS / iPadOS Safari installation guide (never shows Android Install button)
  if (showIosGuide) {
    return (
      <aside
        aria-label="হোম স্ক্রিনে KJFR যোগ করুন"
        className="fixed right-3 bottom-[calc(0.875rem+env(safe-area-inset-bottom))] z-50 w-[min(calc(100vw-1.5rem),340px)] rounded-2xl border border-[#E8ECE8] bg-white p-4 shadow-[0_14px_40px_rgba(32,41,35,0.12)] sm:right-6 sm:bottom-6 sm:w-[390px] sm:p-5"
      >
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E8ECE8] bg-[#F8F9F7] p-1.5">
            <Image
              src="/icons/icon-192x192.png"
              alt="KJFR App Icon"
              width={36}
              height={36}
              className="h-full w-full object-contain"
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <h2 className="text-[15px] font-semibold leading-snug text-[#202923]">
                হোম স্ক্রিনে KJFR যোগ করুন
              </h2>
              <button
                type="button"
                onClick={handleDismiss}
                aria-label="ইনস্টলেশন গাইড বন্ধ করুন"
                className="-mt-1 -mr-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[#929A94] transition-colors hover:bg-[#F5F7F4] hover:text-[#202923] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <ol className="mt-3.5 space-y-2 rounded-xl border border-[#E8ECE8] bg-[#F8F9F7] p-3 text-xs text-[#202923]">
          <li className="flex items-center gap-2.5">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white text-[#028D47] shadow-2xs">
              <Share className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span>
              ১. <span className="font-en font-medium">Safari</span>-এর{" "}
              <span className="font-en font-medium">Share</span> বাটনে ট্যাপ করুন।
            </span>
          </li>
          <li className="flex items-center gap-2.5">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white text-[#780107] shadow-2xs">
              <PlusSquare className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span>
              ২. &ldquo;<span className="font-en font-medium">Add to Home Screen</span>&rdquo;
              নির্বাচন করুন।
            </span>
          </li>
          <li className="flex items-center gap-2.5">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white text-[#028D47] shadow-2xs">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span>
              ৩. ইনস্টল করতে &ldquo;<span className="font-en font-medium">Add</span>&rdquo; ট্যাপ
              করুন।
            </span>
          </li>
        </ol>

        <div className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={handleDismiss}
            className="inline-flex min-h-[36px] items-center justify-center rounded-xl border border-[#E8ECE8] bg-white px-4 py-1.5 text-xs font-medium text-[#69736D] transition-colors hover:bg-[#F5F7F4] hover:text-[#202923] cursor-pointer"
          >
            পরে দেখব
          </button>
        </div>
      </aside>
    );
  }

  return null;
}
