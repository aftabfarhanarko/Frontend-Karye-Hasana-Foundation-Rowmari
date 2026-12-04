import Link from "next/link";
import Image from "next/image";
import { Globe, HeartHandshake, Mail, MapPin, Phone } from "lucide-react";
import { FOOTER_QUICK_LINKS, FOOTER_SUPPORT_LINKS, SITE_BRAND } from "@/constants/site";
import { Button } from "@/components/ui/Button";

export function MainFooter() {
  const currentYear = 2026;

  return (
    <footer className="islamic-pattern-bg relative overflow-hidden border-t border-[#E8EAE5] bg-[#FAFAF7] text-[#334155]">
      {/* Subtle heritage dome/arch silhouette watermark in light emerald */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 400"
        className="pointer-events-none absolute right-1/2 bottom-0 h-[340px] w-[520px] translate-x-1/2 text-[#009B55]/[0.045] lg:right-12 lg:translate-x-0"
        fill="currentColor"
      >
        <path d="M300 28C220 90 180 165 180 250V400H420V250C420 165 380 90 300 28ZM110 170C75 205 60 250 60 300V400H150V250C150 220 135 190 110 170ZM490 170C465 190 450 220 450 250V400H540V300C540 250 525 205 490 170Z" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Organization Identity */}
          <div className="space-y-4 lg:col-span-4">
            <Link href="/" className="inline-flex rounded-lg bg-white p-2 shadow-2xs border border-[#E8EAE5]">
              <Image
                src="/images/logo.png"
                alt={SITE_BRAND.fullNameBn}
                width={666}
                height={375}
                className="h-12 w-auto"
              />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#64748B]">
              {SITE_BRAND.descriptionBn}
            </p>
            <div className="pt-1">
              <Button asChild variant="primary" size="sm">
                <Link href="/donate">
                  <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                  <span>এখনই অনুদান প্রদান করুন</span>
                </Link>
              </Button>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold tracking-wide text-[#009B55]">প্রতিষ্ঠান পরিচিতি</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-1 text-[#334155] transition-colors hover:text-[#009B55]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold tracking-wide text-[#009B55]">অনুদান ও সহায়তা</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_SUPPORT_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-1 text-[#334155] transition-colors hover:text-[#009B55]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold tracking-wide text-[#009B55]">যোগাযোগের ঠিকানা</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#334155]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A50016]" aria-hidden="true" />
                <span>{SITE_BRAND.addressBn}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#A50016]" aria-hidden="true" />
                <a
                  href={`tel:${SITE_BRAND.phone.replace(/\s+/g, "")}`}
                  className="hover:text-[#009B55]"
                >
                  {SITE_BRAND.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#A50016]" aria-hidden="true" />
                <a href={`mailto:${SITE_BRAND.email}`} className="hover:text-[#009B55]">
                  {SITE_BRAND.email}
                </a>
              </li>
            </ul>

            <div className="mt-5 flex items-center gap-2.5">
              <Link
                href="/contact"
                aria-label="ফেসবুক পেজ"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8EAE5] bg-white text-[#009B55] transition-colors hover:border-[#009B55] hover:bg-[#009B55] hover:text-white"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2V11H7.5v3h2.7v8h3.3z" />
                </svg>
              </Link>
              <Link
                href="/contact"
                aria-label="ইউটিউব চ্যানেল"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8EAE5] bg-white text-[#A50016] transition-colors hover:border-[#A50016] hover:bg-[#A50016] hover:text-white"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2 28.6 28.6 0 0 0 2 12a28.6 28.6 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28.6 28.6 0 0 0 22 12a28.6 28.6 0 0 0-.4-4.8zM10 15.2V8.8l5.5 3.2-5.5 3.2z" />
                </svg>
              </Link>
              <Link
                href="/"
                aria-label="ওয়েবসাইট"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8EAE5] bg-white text-[#009B55] transition-colors hover:border-[#009B55] hover:bg-[#009B55] hover:text-white"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#E8EAE5] pt-6 text-center text-xs text-[#64748B] sm:flex-row sm:text-left">
          <p>
            © {currentYear} {SITE_BRAND.copyrightBn}
          </p>
          <p className="font-en text-[#64748B]">{SITE_BRAND.fullNameEn}</p>
        </div>
      </div>
    </footer>
  );
}
