import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/providers/AppProviders";
import { MainHeader } from "@/components/layout/MainHeader";
import { MainFooter } from "@/components/layout/MainFooter";
import { BackToTop } from "@/components/ui/BackToTop";
import { SITE_BRAND, SITE_URL } from "@/constants/site";

const notoSansBengali = Noto_Sans_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-bengali",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#064B36",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_BRAND.fullNameBn} (${SITE_BRAND.shortName}) | মানবতার সেবায়`,
    template: `%s | ${SITE_BRAND.fullNameBn} (${SITE_BRAND.shortName})`,
  },
  description: SITE_BRAND.descriptionBn,
  keywords: [
    "রৌমারী জনকল্যাণ ওয়েলফেয়ার ফাউন্ডেশন",
    "RJF",
    "Roumari Janakalyan Welfare Foundation",
    "অনুদান",
    "বাংলাদেশ দাতব্য সংস্থা",
    "শিক্ষা বৃত্তি",
    "ত্রাণ সহায়তা",
    "কুড়িগ্রাম সমাজসেবা",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "bn_BD",
    url: SITE_URL,
    siteName: `${SITE_BRAND.fullNameBn} (${SITE_BRAND.shortName})`,
    title: `${SITE_BRAND.fullNameBn} (${SITE_BRAND.shortName})`,
    description: SITE_BRAND.descriptionBn,
    images: [
      {
        url: "/images/hero-foundation.jpg",
        width: 1200,
        height: 675,
        alt: SITE_BRAND.fullNameBn,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_BRAND.fullNameBn} (${SITE_BRAND.shortName})`,
    description: SITE_BRAND.descriptionBn,
    images: ["/images/hero-foundation.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="bn"
      className={`${notoSansBengali.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F8FAF8] text-[#202923]">
        <a
          href="#main-content"
          className="visually-hidden focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-[#064B36] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          মূল বিষয়বস্তুতে যান
        </a>
        <AppProviders>
          <MainHeader />
          <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
            {children}
          </main>
          <MainFooter />
          <BackToTop />
        </AppProviders>
      </body>
    </html>
  );
}
