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
    "কর্যে হাসানা ফাউন্ডেশন রৌমারীর সাথে যোগাযোগ করুন — ঠিকানা, ফোন, ইমেইল ও সরাসরি বার্তা পাঠানোর মাধ্যম।",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-[#E8EAE5] bg-[#FAFAF7] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb items={[{ label: "যোগাযোগ" }]} />
          <h1 className="mt-4 text-3xl font-extrabold text-[#009B55] sm:text-4xl">
            আমাদের সাথে যোগাযোগ করুন
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#64748B] sm:text-base">
            যেকোনো মানবিক সহায়তা, অনুদান যাচাই বা স্বেচ্ছাসেবক হিসেবে অংশগ্রহণের জন্য আমাদের সাথে যোগাযোগ করতে পারেন।
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Contact Info Cards */}
            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-2xl border border-[#E8EAE5] bg-white p-6 shadow-xs">
                <h2 className="text-lg font-extrabold text-[#334155]">
                  প্রাতিষ্ঠানিক যোগাযোগ তথ্য
                </h2>
                <ul className="mt-5 space-y-4 text-sm text-[#334155]">
                  <li className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#A50016]/10 text-[#008046]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-bold">কার্যালয়ের ঠিকানা</p>
                      <p className="mt-0.5 text-[#64748B]">{SITE_BRAND.addressBn}</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#A50016]/10 text-[#008046]">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-bold">ফোন নম্বর</p>
                      <a
                        href={`tel:${SITE_BRAND.phone.replace(/\s+/g, "")}`}
                        className="mt-0.5 block text-[#008046] hover:text-[#A50016]"
                      >
                        {SITE_BRAND.phone}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#A50016]/10 text-[#008046]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-bold">ইমেইল</p>
                      <a
                        href={`mailto:${SITE_BRAND.email}`}
                        className="mt-0.5 block text-[#008046] hover:text-[#A50016]"
                      >
                        {SITE_BRAND.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#A50016]/25 text-[#008046]">
                      <Clock className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-bold">কার্যালয় সময়সূচি</p>
                      <p className="mt-0.5 text-[#64748B]">
                        শনিবার — বৃহস্পতিবার, সকাল ৯:০০ থেকে বিকাল ৫:০০ পর্যন্ত
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl bg-[#009B55] p-6 text-white">
                <h3 className="text-lg font-extrabold">তাৎক্ষণিক অনুদান পাঠাতে চান?</h3>
                <p className="mt-2 text-sm text-white/85">
                  বিকাশ, নগদ, রকেট বা ব্যাংক ট্রান্সফারের মাধ্যমে সরাসরি অনুদান প্রদান করুন।
                </p>
                <div className="mt-4">
                  <Button asChild variant="green" size="md">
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
