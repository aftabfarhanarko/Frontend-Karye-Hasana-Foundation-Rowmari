import Link from "next/link";
import { ArrowRight, HeartHandshake, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function CTASection() {
  return (
    <section aria-label="যোগাযোগ ও অংশগ্রহণ" className="bg-white py-7 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          data-aos="fade-up"
          className="islamic-hero-bg overflow-hidden rounded-2xl border border-[#E8EAE5] px-5 py-8 shadow-sm sm:px-9 sm:py-10"
        >
          <div className="flex flex-col items-center justify-between gap-6 text-center lg:flex-row lg:text-left">
            <div className="max-w-xl">
              <span className="inline-flex items-center rounded-full border border-[#009B55]/25 bg-white px-3 py-1 text-xs font-semibold text-[#009B55]">
                মানবতার কল্যাণে অংশ নিন
              </span>
              <h2 className="mt-3 text-xl font-extrabold leading-snug text-[#334155] sm:text-2xl lg:text-3xl">
                মানবিক কার্যক্রমে যুক্ত হতে যোগাযোগ করুন
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#64748B] sm:text-base">
                দাতা সদস্য হতে, স্বেচ্ছাসেবক হিসেবে যোগ দিতে অথবা যেকোনো সহায়তার তথ্য জানতে আমাদের সাথে সরাসরি যোগাযোগ করুন।
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button asChild variant="primary" size="lg" className="w-full sm:w-auto">
                <Link href="/donate">
                  <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                  <span>অনুদান প্রদান করুন</span>
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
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
