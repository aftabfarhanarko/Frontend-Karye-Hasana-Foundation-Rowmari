import Link from "next/link";
import { ArrowRight, HeartHandshake, Mail } from "lucide-react";

export function CommunityCTA() {
  return (
    <section
      aria-label="মানবতার কল্যাণে অংশগ্রহণ"
      className="bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div
          data-aos="fade-up"
          className="mx-auto max-w-[700px] text-center"
        >
          <p className="font-en text-xs font-semibold uppercase tracking-[0.14em] text-[#780107]">
            GET INVOLVED
          </p>
          <h2 className="mt-2.5 text-[26px] font-semibold leading-[1.26] tracking-tight text-[#1F1F1F] sm:text-[34px] lg:text-[40px]">
            মানবতার কল্যাণে আপনার অংশগ্রহণও গুরুত্বপূর্ণ
          </h2>
          <p className="mt-3.5 text-[15px] leading-[1.78] text-[#333333] sm:text-[17px]">
            অনুদান দিতে, স্বেচ্ছাসেবক হিসেবে যোগ দিতে অথবা যেকোনো সহায়তার তথ্য জানতে
            আমাদের সাথে যোগাযোগ করুন।
          </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <Link
              href="/donate"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[10px] border border-transparent bg-transparent px-6 py-3 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F8F6] sm:w-auto sm:text-base"
            >
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              <span>অনুদান প্রদান করুন</span>
            </Link>

            <Link
              href="/contact"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[10px] border border-transparent bg-transparent px-6 py-3 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F8F6] sm:w-auto sm:text-base"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>যোগাযোগ করুন</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
