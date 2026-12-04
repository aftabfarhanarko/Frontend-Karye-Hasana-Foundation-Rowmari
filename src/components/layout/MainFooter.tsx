import Link from "next/link";
import Image from "next/image";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { SITE_BRAND } from "@/constants/site";

const ABOUT_LINKS = [
  { label: "আমাদের সম্পর্কে", href: "/about" },
  { label: "কার্যক্রমসমূহ", href: "/activities" },
  { label: "কার্যনির্বাহী কমিটি", href: "/committee" },
  { label: "উপদেষ্টামণ্ডলী", href: "/advisors" },
] as const;

const SUPPORT_LINKS = [
  { label: "অনুদান প্রদান", href: "/donate" },
  { label: "দাতা সদস্য ও স্বীকৃতি", href: "/donors" },
  { label: "আর্থিক স্বচ্ছতা", href: "/financial-reports" },
  { label: "সংবাদ ও নোটিশ", href: "/notices" },
] as const;

export function MainFooter() {
  const currentYear = 2026;

  return (
    <footer className="border-t border-[#E8ECE8] bg-[#F8F8F6] text-[#202923]">
      <div
        data-aos="fade-up"
        className="mx-auto max-w-[1240px] px-5 pt-12 pb-8 sm:px-6 sm:pt-14 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* COLUMN 01 — ORGANIZATION */}
          <div className="space-y-3.5 lg:col-span-4">
            <Link
              href="/"
              className="inline-flex rounded-[10px] border border-[#E8ECE8] bg-white p-2"
              aria-label={`${SITE_BRAND.fullNameBn} — হোমপেজ`}
            >
              <Image
                src="/images/logo.png"
                alt={SITE_BRAND.fullNameBn}
                width={666}
                height={375}
                className="h-11 w-auto"
              />
            </Link>
            <p className="text-[15px] font-semibold text-[#202923]">
              {SITE_BRAND.fullNameBn}
            </p>
            <p className="max-w-xs text-[14px] leading-[1.7] text-[#6B756F]">
              {SITE_BRAND.descriptionBn}
            </p>
            <p className="flex items-start gap-2 text-xs text-[#6B756F]">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#780107]" aria-hidden="true" />
              <span>{SITE_BRAND.addressBn}</span>
            </p>
          </div>

          {/* COLUMN 02 — ABOUT */}
          <div className="lg:col-span-2">
            <h3 className="font-en text-xs font-semibold uppercase tracking-[0.12em] text-[#780107]">
              ABOUT
            </h3>
            <p className="mt-1 text-sm font-semibold text-[#202923]">প্রতিষ্ঠান পরিচিতি</p>
            <ul className="mt-3.5 space-y-2 text-[14px]">
              {ABOUT_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-0.5 text-[#6B756F] transition-colors hover:text-[#780107]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 03 — SUPPORT */}
          <div className="lg:col-span-3">
            <h3 className="font-en text-xs font-semibold uppercase tracking-[0.12em] text-[#780107]">
              SUPPORT
            </h3>
            <p className="mt-1 text-sm font-semibold text-[#202923]">সহায়তা ও স্বচ্ছতা</p>
            <ul className="mt-3.5 space-y-2 text-[14px]">
              {SUPPORT_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-0.5 text-[#6B756F] transition-colors hover:text-[#780107]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 04 — CONTACT */}
          <div className="lg:col-span-3">
            <h3 className="font-en text-xs font-semibold uppercase tracking-[0.12em] text-[#780107]">
              CONTACT
            </h3>
            <p className="mt-1 text-sm font-semibold text-[#202923]">যোগাযোগ</p>
            <ul className="mt-3.5 space-y-2.5 text-[14px] text-[#6B756F]">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[#780107]" aria-hidden="true" />
                <a
                  href={`tel:${SITE_BRAND.phone.replace(/\s+/g, "")}`}
                  className="hover:text-[#780107]"
                >
                  {SITE_BRAND.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[#780107]" aria-hidden="true" />
                <a href={`mailto:${SITE_BRAND.email}`} className="hover:text-[#780107]">
                  {SITE_BRAND.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#028D47]" aria-hidden="true" />
                <span>{SITE_BRAND.addressBn}</span>
              </li>
            </ul>

            <div className="mt-4 flex items-center gap-2">
              <Link
                href="/contact"
                aria-label="ফেসবুক"
                className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#E8ECE8] bg-white text-[#202923] transition-colors hover:border-[#780107] hover:text-[#780107]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2V11H7.5v3h2.7v8h3.3z" />
                </svg>
              </Link>
              <Link
                href="/contact"
                aria-label="ইউটিউব"
                className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#E8ECE8] bg-white text-[#202923] transition-colors hover:border-[#780107] hover:text-[#780107]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2 28.6 28.6 0 0 0 2 12a28.6 28.6 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28.6 28.6 0 0 0 22 12a28.6 28.6 0 0 0-.4-4.8zM10 15.2V8.8l5.5 3.2-5.5 3.2z" />
                </svg>
              </Link>
              <Link
                href="/"
                aria-label="ওয়েবসাইট"
                className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#E8ECE8] bg-white text-[#202923] transition-colors hover:border-[#028D47] hover:text-[#028D47]"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#E8ECE8] pt-6 text-center text-xs text-[#6B756F] sm:flex-row sm:text-left">
          <p>
            © {currentYear} {SITE_BRAND.copyrightBn}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/financial-reports" className="hover:text-[#780107]">
              আর্থিক স্বচ্ছতা নীতি
            </Link>
            <Link href="/qard-hasana" className="hover:text-[#780107]">
              কর্জে হাসানা শর্তাবলি
            </Link>
            <span className="font-en">{SITE_BRAND.fullNameEn}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
