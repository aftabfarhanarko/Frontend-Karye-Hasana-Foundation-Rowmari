import Link from "next/link";
import Image from "next/image";
import { SITE_BRAND } from "@/constants/site";

const MENU_LINKS = [
  { label: "হোম", href: "/" },
  { label: "আমাদের সম্পর্কে", href: "/about" },
  { label: "কার্যক্রমসমূহ", href: "/activities" },
  { label: "উপকারভোগীর গল্প", href: "/beneficiary-stories" },
  { label: "কার্যক্রমের গ্যালারি", href: "/gallery" },
] as const;

const JOIN_LINKS = [
  { label: "অনুদান প্রদান করুন", href: "/donate" },
  { label: "কর্জে হাসানার আবেদন", href: "/qard-hasana" },
  { label: "দানকারী সদস্য", href: "/donors" },
  { label: "কার্যনির্বাহী কমিটি", href: "/committee" },
  { label: "সম্মানিত উপদেষ্টামণ্ডলী", href: "/advisors" },
] as const;

const OTHER_LINKS = [
  { label: "আর্থিক প্রতিবেদন", href: "/financial-reports" },
  { label: "নোটিশ ও বিজ্ঞপ্তি", href: "/notices" },
  { label: "যোগাযোগ ও ঠিকানা", href: "/contact" },
  { label: "অ্যাডমিন লগইন", href: "/login" },
] as const;

const SOCIALS = [
  {
    label: "ফেসবুক",
    href: "https://facebook.com",
    path: "M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2V11H7.5v3h2.7v8h3.3z",
  },
  {
    label: "ইউটিউব",
    href: "https://youtube.com",
    path: "M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2 28.6 28.6 0 0 0 2 12a28.6 28.6 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28.6 28.6 0 0 0 22 12a28.6 28.6 0 0 0-.4-4.8zM10 15.2V8.8l5.5 3.2-5.5 3.2z",
  },
  {
    label: "লিংকডইন",
    href: "https://linkedin.com",
    path: "M6.9 8.9H3.6V20h3.3V8.9zM5.3 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.4 13.4c0-3-1.6-4.7-3.9-4.7-1.7 0-2.6.9-3 1.6V8.9h-3.3V20h3.3v-6c0-1.6.3-3.1 2.3-3.1 2 0 2 1.8 2 3.2V20h3.3l.1-6.6z",
  },
] as const;

function MosqueSilhouette() {
  return (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 1600 420"
        preserveAspectRatio="xMidYMax slice"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 w-full text-[#0F3F25] sm:h-64 lg:h-full"
        fill="currentColor"
      >
        <path d="M640 420V250a160 160 0 0 1 320 0v170z" />
        <path d="M800 70a28 28 0 1 0 22 46 22 22 0 1 1 -22 -46z" opacity="0.9" />
        <rect x="520" y="120" width="34" height="300" rx="4" />
        <path d="M512 120h50l-25-60z" />
        <rect x="1046" y="120" width="34" height="300" rx="4" />
        <path d="M1038 120h50l-25-60z" />
        <path d="M300 420v-90a90 90 0 0 1 180 0v90z" />
        <path d="M1120 420v-90a90 90 0 0 1 180 0v90z" />
        <path d="M120 420v-60a60 60 0 0 1 120 0v60z" />
        <path d="M1360 420v-60a60 60 0 0 1 120 0v60z" />
        <rect x="40" y="200" width="22" height="220" rx="3" />
        <rect x="1540" y="200" width="22" height="220" rx="3" />
        <rect x="0" y="390" width="1600" height="30" />
      </svg>
      {/* soft fade so the silhouette melts into the background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B2E1A] via-[#0B2E1A]/40 to-transparent"
      />
    </>
  );
}

export function MainFooter() {
  const currentYear = 2026;

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#0E3B22] to-[#0B2E1A] text-white">
      <MosqueSilhouette />

      <div
        data-aos="fade-up"
        className="relative z-10 mx-auto max-w-6xl px-5 pt-12 sm:px-6 sm:pt-14 lg:px-8 lg:pt-16"
      >
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-x-8">
          {/* Brand */}
          <div className="col-span-2 mx-auto flex max-w-md flex-col items-center text-center sm:col-span-3 lg:col-span-1 lg:mx-0 lg:items-start lg:text-left">
            <Link
              href="/"
              aria-label={`${SITE_BRAND.fullNameBn} — হোমপেজ`}
              className="inline-block transition-transform duration-300 hover:scale-[1.03] motion-reduce:transition-none"
            >
              <Image
                src="/images/logo.png"
                alt={SITE_BRAND.fullNameBn}
                width={666}
                height={375}
                className="h-14 w-auto sm:h-16"
              />
            </Link>

            <p className="mt-4 text-[13.5px] leading-[1.85] text-white/85 sm:text-sm">
              {SITE_BRAND.descriptionBn}
            </p>

            <div className="mt-5 flex items-center gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white/[0.07] text-white ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/15 active:scale-95 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <svg
                    className="h-[18px] w-[18px]"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <FooterColumn title="মেনু" links={MENU_LINKS} />
          <FooterColumn title="যুক্ত হোন" links={JOIN_LINKS} />
          <FooterColumn
            title="অন্যান্য"
            links={OTHER_LINKS}
            className="col-span-2 sm:col-span-1"
          />
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/10 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5 text-center text-xs font-medium leading-relaxed text-white/80 sm:mt-12 sm:flex-row sm:text-left sm:text-sm">
          <p>
            স্বত্ব © {currentYear} {SITE_BRAND.copyrightBn} - সর্ব স্বত্ব সংরক্ষিত।
          </p>
          <p className="font-en text-white/75">
            Developed by{" "}
            <span className="font-semibold text-[#E8B95C]">Aftab Farhan Arko</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
  className,
}: {
  title: string;
  links: ReadonlyArray<{ label: string; href: string }>;
  className?: string;
}) {
  return (
    <nav aria-label={title} className={className}>
      <h3 className="text-base font-bold text-white sm:text-lg">
        {title}
        <span
          aria-hidden="true"
          className="mt-2 block h-0.5 w-6 rounded-full bg-[#E8B95C]/80"
        />
      </h3>
      <ul className="mt-3 space-y-0.5 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group inline-flex min-h-[40px] items-center leading-snug text-white/75 transition-all duration-300 hover:translate-x-1 hover:text-white motion-reduce:transition-none motion-reduce:hover:translate-x-0"
            >
              <span className="relative">
                {link.label}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 left-0 h-px w-0 bg-[#E8B95C] transition-all duration-300 group-hover:w-full motion-reduce:transition-none"
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}