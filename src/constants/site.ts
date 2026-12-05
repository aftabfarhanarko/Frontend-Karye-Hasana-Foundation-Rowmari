export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://karjehasanaroumari.org").replace(
  /\/+$/,
  "",
);

export interface NavItem {
  label: string;
  href: string;
}

export function getActiveNavigationHref(
  pathname: string,
  items: readonly { href: string }[],
): string | null {
  let activeHref: string | null = null;

  for (const item of items) {
    const matches =
      item.href === "/"
        ? pathname === "/"
        : pathname === item.href || pathname.startsWith(`${item.href}/`);

    if (matches && (!activeHref || item.href.length > activeHref.length)) {
      activeHref = item.href;
    }
  }

  return activeHref;
}

export type SidebarIconKey =
  | "home"
  | "users"
  | "layers"
  | "hand-coins"
  | "bar-chart"
  | "committee"
  | "megaphone"
  | "image"
  | "map-pin";

export interface SidebarNavItem {
  labelBn: string;
  subLabelBn?: string;
  labelEn: string;
  subLabelEn?: string;
  href: string;
  icon: SidebarIconKey;
}

export const SITE_BRAND = {
  shortName: "কর্জে হাসানা ফাউন্ডেশন",
  fullNameEn: "Karye Hasana Foundation Rowmari",
  fullNameBn: "কর্জে হাসানা ফাউন্ডেশন রৌমারী",
  taglineBn: "মানবতার সেবায়, সুদমুক্ত সহায়তা ও স্বচ্ছ সামাজিক উন্নয়নে",
  descriptionBn:
    "রৌমারী ও কুড়িগ্রাম অঞ্চলের সুবিধাবঞ্চিত মানুষের কর্জে হাসানা (সুদমুক্ত ঋণ সহায়তা), শিক্ষা, স্বাস্থ্য, জরুরি ত্রাণ ও টেকসই জীবিকায়নে নিবেদিত একটি অলাভজনক মানবিক প্রতিষ্ঠান।",
  addressBn: "রৌমারী, কুড়িগ্রাম, রংপুর বিভাগ, বাংলাদেশ",
  phone: "+880 1700-000000",
  email: "info@karjehasanaroumari.org",
  copyrightBn: "কর্জে হাসানা ফাউন্ডেশন রৌমারী। সর্বস্বত্ব সংরক্ষিত।",
} as const;

export const KARJE_HASANA_CONTRIBUTORS_PATH = "/qard-hasana/contributors";

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "হোম", href: "/" },
  { label: "আমাদের সম্পর্কে", href: "/about" },
  { label: "কার্যক্রম", href: "/activities" },
  { label: "কর্জে হাসানা", href: "/qard-hasana" },
  { label: "যোগাযোগ", href: "/contact" },
];

export const MORE_NAV_ITEMS: NavItem[] = [
  { label: "কর্জে হাসানা তহবিলে অনুদানকারী", href: KARJE_HASANA_CONTRIBUTORS_PATH },
  { label: "আর্থিক প্রতিবেদন", href: "/financial-reports" },
  { label: "কার্যনির্বাহী কমিটি", href: "/committee" },
  { label: "সম্মানিত উপদেষ্টামণ্ডলী", href: "/advisors" },
  { label: "নোটিশ ও বিজ্ঞপ্তি", href: "/notices" },
  { label: "কার্যক্রমের গ্যালারি", href: "/gallery" },
];

export const MOBILE_SIDEBAR_ITEMS: SidebarNavItem[] = [
  { labelBn: "হোম", labelEn: "Home", href: "/", icon: "home" },
  { labelBn: "আমাদের সম্পর্কে", labelEn: "About Us", href: "/about", icon: "users" },
  { labelBn: "আমাদের কার্যক্রম", labelEn: "Our Activities", href: "/activities", icon: "layers" },
  {
    labelBn: "কর্জে হাসানার জন্য আবেদন",
    labelEn: "Apply for Qard Hasana",
    href: "/qard-hasana",
    icon: "hand-coins",
  },
  {
    labelBn: "কর্জে হাসানা তহবিলে অনুদানকারী",
    labelEn: "Qard Hasana Contributors",
    href: KARJE_HASANA_CONTRIBUTORS_PATH,
    icon: "hand-coins",
  },
  {
    labelBn: "আর্থিক প্রতিবেদন",
    subLabelBn: "আয়-ব্যয়ের হিসাব",
    labelEn: "Financial Report",
    subLabelEn: "Income & Expense Account",
    href: "/financial-reports",
    icon: "bar-chart",
  },
  {
    labelBn: "কার্যনির্বাহী কমিটি",
    labelEn: "Executive Committee",
    href: "/committee",
    icon: "committee",
  },
  {
    labelBn: "সম্মানিত উপদেষ্টামণ্ডলী",
    labelEn: "Advisory Board",
    href: "/advisors",
    icon: "users",
  },
  { labelBn: "নোটিশ", labelEn: "Notices", href: "/notices", icon: "megaphone" },
  { labelBn: "কার্যক্রমের ছবি", labelEn: "Activity Gallery", href: "/gallery", icon: "image" },
  {
    labelBn: "যোগাযোগ ও ঠিকানা",
    labelEn: "Contact & Address",
    href: "/contact",
    icon: "map-pin",
  },
];

export const FOOTER_QUICK_LINKS: NavItem[] = [
  { label: "আমাদের সম্পর্কে", href: "/about" },
  { label: "চলমান কার্যক্রম", href: "/activities" },
  { label: "কর্জে হাসানার আবেদন", href: "/qard-hasana" },
  { label: "আর্থিক প্রতিবেদন", href: "/financial-reports" },
  { label: "কার্যনির্বাহী কমিটি", href: "/committee" },
];

export const FOOTER_SUPPORT_LINKS: NavItem[] = [
  { label: "অনুদান প্রদান করুন", href: "/donate" },
  { label: "নোটিশ ও বিজ্ঞপ্তি", href: "/notices" },
  { label: "কার্যক্রমের ছবি", href: "/gallery" },
  { label: "যোগাযোগ ও সহায়তা", href: "/contact" },
];

export const PRESET_DONATION_AMOUNTS = [500, 1000, 2500, 5000] as const;

export const FOUNDATION_MISSION_VISION = {
  introTitle: "মানবতার সেবায় স্বচ্ছ ও মর্যাদাপূর্ণ সামাজিক উদ্যোগ",
  introDescription:
    "সুবিধাবঞ্চিত ও দুর্যোগপ্রবণ জনগোষ্ঠীর মৌলিক চাহিদা পূরণ, সুদমুক্ত কর্জে হাসানা সহায়তা, শিক্ষার প্রসার এবং স্বনির্ভর সমাজ গঠনে কর্জে হাসানা ফাউন্ডেশন রৌমারী নিরলসভাবে কাজ করে যাচ্ছে। প্রতিটি অনুদান ও কার্যক্রম স্বচ্ছতা এবং জবাবদিহিতার ভিত্তিতে পরিচালিত হয়।",
  missionTitle: "আমাদের লক্ষ্য (Mission)",
  missionText:
    "সুদমুক্ত কর্জে হাসানা, শিক্ষা বৃত্তি, প্রাথমিক স্বাস্থ্যসেবা ও জরুরি ত্রাণ সহায়তার মাধ্যমে অসহায় পরিবারগুলোকে মর্যাদাপূর্ণ ও স্বনির্ভর জীবন গড়তে সহায়তা করা।",
  visionTitle: "আমাদের স্বপ্ন (Vision)",
  visionText:
    "এমন একটি মানবিক, শিক্ষিত ও দায়িত্বশীল সমাজ গড়ে তোলা যেখানে প্রতিটি মানুষ মৌলিক অধিকার ও সমান সুযোগ নিয়ে নিরাপদে বসবাস করতে পারবে।",
  commitmentTitle: "আমাদের অঙ্গীকার",
  commitmentText:
    "প্রতিটি অনুদানের শতভাগ স্বচ্ছ হিসাব, যাচাইকৃত উপকারভোগী নির্বাচন এবং মাঠ পর্যায়ে সরাসরি বাস্তবায়নের মাধ্যমে জনগণের আস্থা অটুট রাখা।",
} as const;
