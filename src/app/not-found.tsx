import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <span className="rounded-full bg-[#790208]/10 px-4 py-1 text-sm font-bold text-[#790208]">
        ৪০৪ — পৃষ্ঠা পাওয়া যায়নি
      </span>
      <h1 className="mt-4 text-2xl font-extrabold text-[#58030B] sm:text-3xl">
        দুঃখিত, আপনার কাঙ্ক্ষিত পৃষ্ঠাটি পাওয়া যায়নি
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[#665B5C] sm:text-base">
        লিংকটি পরিবর্তিত হতে পারে অথবা বর্তমানে উপলব্ধ নয়। অনুগ্রহ করে হোমপেজে ফিরে যান অথবা চলমান কার্যক্রম দেখুন।
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Button asChild variant="primary" size="md">
          <Link href="/">
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>হোমপেজে ফিরুন</span>
          </Link>
        </Button>
        <Button asChild variant="outline" size="md">
          <Link href="/activities">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>চলমান কার্যক্রম</span>
          </Link>
        </Button>
      </div>
    </section>
  );
}
