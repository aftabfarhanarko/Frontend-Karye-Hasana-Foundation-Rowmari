import Link from "next/link";
import { ArrowRight, HeartHandshake, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function CTASection() {
  return (
    <section aria-label="যোগাযোগ ও অংশগ্রহণ" className="relative bg-[#F8F5F2] pt-6">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#58030B]"
      />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-xl bg-[#790208] px-6 py-9 text-white shadow-lg sm:px-10 sm:py-12">
          <div className="flex flex-col items-center justify-between gap-6 text-center lg:flex-row lg:text-left">
            <div className="max-w-xl">
              <h2 className="text-xl font-extrabold leading-snug sm:text-2xl lg:text-3xl">
                মানবিক সেবায় আমাদের সাথে যুক্ত হোন
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-white/90 sm:text-base">
                দাতা সদস্য হিসেবে যোগ দিতে, স্বেচ্ছাসেবক হতে অথবা যেকোনো মানবিক সহায়তার তথ্যের জন্য আমাদের সাথে যোগাযোগ করুন।
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button asChild variant="green" size="lg" className="w-full sm:w-auto">
                <Link href="/donate">
                  <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                  <span>এখনই অনুদান দিন</span>
                </Link>
              </Button>
              <Button
                asChild
                variant="white"
                size="lg"
                className="w-full text-[#58030B] sm:w-auto"
              >
                <Link href="/contact">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>যোগাযোগ করুন</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
