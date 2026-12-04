import type { Metadata } from "next";
import Link from "next/link";
import { Clock, HeartHandshake, Mail, MapPin, Phone } from "lucide-react";
import { SITE_BRAND } from "@/constants/site";
import { InternalPageHeader } from "@/components/shared/InternalPageHeader";
import { ContactFormClient } from "@/components/sections/ContactFormClient";

export const metadata: Metadata = {
  title: "যোগাযোগ করুন",
  description:
    "কর্জে হাসানা ফাউন্ডেশন রৌমারীর সাথে যোগাযোগ করুন — ঠিকানা, ফোন, ইমেইল ও সরাসরি বার্তা পাঠানোর মাধ্যম।",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-white text-[#1F1F1F]">
      <InternalPageHeader
        breadcrumbs={[{ label: "যোগাযোগ" }]}
        eyebrow="CONTACT US"
        title="যোগাযোগ করুন"
        description="যেকোনো মানবিক সহায়তা, অনুদান যাচাই বা স্বেচ্ছাসেবক হিসেবে অংশগ্রহণের জন্য আমাদের সাথে যোগাযোগ করতে পারেন।"
      />

      <section className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Editorial Contact Details Column */}
            <div className="space-y-7 lg:col-span-5">
              <div>
                <p className="font-en text-xs font-semibold uppercase tracking-[0.14em] text-[#780107]">
                  OFFICE & CHANNELS
                </p>
                <h2 className="mt-1.5 text-[22px] font-semibold text-[#1F1F1F]">
                  প্রাতিষ্ঠানিক যোগাযোগ তথ্য
                </h2>
              </div>

              <ul className="divide-y divide-[#E7EBE7] border-y border-[#E7EBE7] text-sm">
                <li className="flex items-start gap-3.5 py-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[#E7EBE7] bg-[#F8F9F7] text-[#780107]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-[#1F1F1F]">কার্যালয়ের ঠিকানা</p>
                    <p className="mt-0.5 text-[#333333]">{SITE_BRAND.addressBn}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5 py-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[#E7EBE7] bg-[#F8F9F7] text-[#780107]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-[#1F1F1F]">ফোন নম্বর</p>
                    <a
                      href={`tel:${SITE_BRAND.phone.replace(/\s+/g, "")}`}
                      className="mt-0.5 block font-medium text-[#780107] hover:text-[#028D47]"
                    >
                      {SITE_BRAND.phone}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5 py-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[#E7EBE7] bg-[#F8F9F7] text-[#780107]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-[#1F1F1F]">ইমেইল</p>
                    <a
                      href={`mailto:${SITE_BRAND.email}`}
                      className="mt-0.5 block font-medium text-[#780107] hover:text-[#028D47]"
                    >
                      {SITE_BRAND.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5 py-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[#E7EBE7] bg-[#F8F9F7] text-[#028D47]">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-[#1F1F1F]">কার্যালয় সময়সূচি</p>
                    <p className="mt-0.5 text-[#333333]">
                      শনিবার — বৃহস্পতিবার, সকাল ৯:০০ থেকে বিকাল ৫:০০ পর্যন্ত
                    </p>
                  </div>
                </li>
              </ul>

              <div className="rounded-[12px] border border-[#E7EBE7] bg-[#F8F9F7] p-6">
                <h3 className="text-[17px] font-semibold text-[#1F1F1F]">
                  সরাসরি অনুদান প্রদান করতে চান?
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#333333]">
                  আমাদের সক্রিয় মানবিক তহবিল ও পেমেন্ট মাধ্যমগুলো দেখতে অনুদান পাতায় যান।
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link
                    href="/donate"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-[10px] bg-[#780107] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#5D0105]"
                  >
                    <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                    <span>অনুদান পাতায় যান</span>
                  </Link>
                  <Link
                    href="/qard-hasana"
                    className="inline-flex min-h-[42px] items-center rounded-[10px] border border-[#E7EBE7] bg-white px-4 py-2 text-sm font-semibold text-[#780107] hover:border-[#780107]"
                  >
                    কর্জে হাসানা আবেদন
                  </Link>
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
    </div>
  );
}
