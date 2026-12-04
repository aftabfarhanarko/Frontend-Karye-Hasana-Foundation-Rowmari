import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WifiOff, Home } from "lucide-react";
import { OfflineRetryButton } from "./OfflineRetryButton";

export const metadata: Metadata = {
  title: "You are offline",
  description: "Please check your internet connection and try again.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function OfflinePage() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-[#F8F9F7] px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-[#E8ECE8] bg-white p-7 text-center shadow-[0_8px_30px_rgba(32,41,35,0.05)] sm:p-9">
        <div className="mx-auto mb-5 flex items-center justify-center">
          <Image
            src="/images/logo.png"
            alt="Karye-Hasana Foundation Roumari"
            width={150}
            height={63}
            className="h-11 w-auto object-contain"
            priority
          />
        </div>

        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#E8ECE8] bg-[#F8F9F7] text-[#780107]">
          <WifiOff className="h-5 w-5" aria-hidden="true" />
        </div>

        <h1 className="font-en text-2xl font-bold tracking-tight text-[#202923]">
          You are offline
        </h1>
        <p className="font-en mt-2.5 text-sm leading-relaxed text-[#69736D]">
          Please check your internet connection and try again.
        </p>
        <p className="mt-2 text-xs text-[#929A94]">
          অনুদান নিশ্চিতকরণ, আবেদন যাচাই ও ড্যাশবোর্ড সেবা ব্যবহারের জন্য সক্রিয় ইন্টারনেট সংযোগ প্রয়োজন।
        </p>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
          <OfflineRetryButton />
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#E8ECE8] bg-white px-5 py-2.5 text-sm font-semibold text-[#202923] transition-colors hover:bg-[#F8F9F7]"
          >
            <Home className="h-4 w-4 text-[#028D47]" aria-hidden="true" />
            <span>মূল পাতা</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
