import type { Metadata } from "next";
import Link from "next/link";
import { Clock, HeartHandshake, Mail, MapPin, Phone } from "lucide-react";
import { SITE_BRAND } from "@/constants/site";
import { PageBreadcrumb } from "@/components/ui/PageBreadcrumb";
import { ContactFormClient } from "@/components/sections/ContactFormClient";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "যোগাযোগ",
  description:
    "রৌমারী জনকল্যাণ ওয়েলফেয়ার ফাউন্ডেশনের সাথে যোগাযোগ করুন — ঠিকানা, ফোন, ইমেইল ও সরাসরি বার্তা পাঠানোর মাধ্যম।",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-[#032D23] py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb
            items={[{ label: "যোগাযোগ" }]}
            className="[&_a]:text-[#E6B85C] [&_span]:text-white/90 [&_svg]:text-white/60"
          />
          <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            আমাদের সাথে যোগাযোগ করুন
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            যেকোনো মানবিক সহায়তা, অনুদান যাচাই বা স্বেচ্ছাসেবক হিসেবে অংশগ্রহণের জন্য আমাদের সাথে যোগাযোগ করতে পারেন।
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Contact Info Cards */}
            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-2xl border border-[#dce5df] bg-white p-6 shadow-xs">
                <h2 className="text-lg font-extrabold text-[#032D23]">
                  প্রাতিষ্ঠানিক যোগাযোগ তথ্য
                </h2>
                <ul className="mt-5 space-y-4 text-sm text-[#202923]">
                  <li className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#078747]/10 text-[#064B36]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-bold">কার্যালয়ের ঠিকানা</p>
                      <p className="mt-0.5 text-[#68746C]">{SITE_BRAND.addressBn}</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#078747]/10 text-[#064B36]">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-bold">ফোন নম্বর</p>
                      <a
                        href={`tel:${SITE_BRAND.phone.replace(/\s+/g, "")}`}
                        className="mt-0.5 block text-[#064B36] hover:text-[#078747]"
                      >
                        {SITE_BRAND.phone}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#078747]/10 text-[#064B36]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-bold">ইমেইল</p>
                      <a
                        href={`mailto:${SITE_BRAND.email}`}
                        className="mt-0.5 block text-[#064B36] hover:text-[#078747]"
                      >
                        {SITE_BRAND.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6B85C]/25 text-[#064B36]">
                      <Clock className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-bold">কার্যালয় সময়সূচি</p>
                      <p className="mt-0.5 text-[#68746C]">
                        শনিবার — বৃহস্পতিবার, সকাল ৯:০০ থেকে বিকাল ৫:০০ পর্যন্ত
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl bg-[#064B36] p-6 text-white">
                <h3 className="text-lg font-extrabold">তাৎক্ষণিক অনুদান পাঠাতে চান?</h3>
                <p className="mt-2 text-sm text-white/85">
                  বিকাশ, নগদ, রকেট বা ব্যাংক ট্রান্সফারের মাধ্যমে সরাসরি অনুদান প্রদান করুন।
                </p>
                <div className="mt-4">
                  <Button asChild variant="gold" size="md">
                    <Link href="/donate">
                      <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                      <span>অনুদান পাতায় যান</span>
                    </Link>
                  </Button>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <ContactFormClient />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
