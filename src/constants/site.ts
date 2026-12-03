export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://rjf.org.bd").replace(
  /\/+$/,
  "",
);

export interface NavItem {
  label: string;
  href: string;
}

export const SITE_BRAND = {
  shortName: "RJF",
  fullNameEn: "Roumari Janakalyan Welfare Foundation",
  fullNameBn: "রৌমারী জনকল্যাণ ওয়েলফেয়ার ফাউন্ডেশন",
  taglineBn: "মানবতার সেবায়, স্বচ্ছতা ও দায়বদ্ধতার সাথে",
  descriptionBn:
    "রৌমারী ও কুড়িগ্রাম অঞ্চলের সুবিধাবঞ্চিত মানুষের শিক্ষা, স্বাস্থ্য, জরুরি ত্রাণ ও টেকসই জীবিকায়নে নিবেদিত একটি অলাভজনক জনকল্যাণমূলক সংস্থা।",
  addressBn: "রৌমারী, কুড়িগ্রাম, রংপুর বিভাগ, বাংলাদেশ",
  phone: "+880 1700-000000",
  email: "info@rjf.org.bd",
  copyrightBn: "রৌমারী জনকল্যাণ ওয়েলফেয়ার ফাউন্ডেশন (RJF)। সর্বস্বত্ব সংরক্ষিত।",
} as const;

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "হোম", href: "/" },
  { label: "আমাদের সম্পর্কে", href: "/about" },
  { label: "চলমান কার্যক্রম", href: "/activities" },
  { label: "অনুদান", href: "/donate" },
  { label: "উপদেষ্টামণ্ডলী", href: "/advisors" },
  { label: "যোগাযোগ", href: "/contact" },
];

export const FOOTER_QUICK_LINKS: NavItem[] = [
  { label: "আমাদের সম্পর্কে", href: "/about" },
  { label: "চলমান কার্যক্রম", href: "/activities" },
  { label: "উপকারভোগী গল্প", href: "/beneficiary-stories" },
  { label: "উপদেষ্টামণ্ডলী", href: "/advisors" },
];

export const FOOTER_SUPPORT_LINKS: NavItem[] = [
  { label: "অনুদান প্রদান করুন", href: "/donate" },
  { label: "পেমেন্ট নির্দেশনা", href: "/donate/payment" },
  { label: "যোগাযোগ ও সহায়তা", href: "/contact" },
];

export const PRESET_DONATION_AMOUNTS = [500, 1000, 2500, 5000] as const;

export const FOUNDATION_MISSION_VISION = {
  introTitle: "মানবতার পাশে রৌমারী জনকল্যাণ ওয়েলফেয়ার ফাউন্ডেশন",
  introDescription:
    "সুবিধাবঞ্চিত ও দুর্যোগপ্রবণ জনগোষ্ঠীর মৌলিক চাহিদা পূরণ, শিক্ষার প্রসার এবং স্বনির্ভর সমাজ গঠনে রৌমারী জনকল্যাণ ওয়েলফেয়ার ফাউন্ডেশন (RJF) নিরলসভাবে কাজ করে যাচ্ছে। প্রতিটি অনুদান ও কার্যক্রম স্বচ্ছতা এবং জবাবদিহিতার ভিত্তিতে পরিচালিত হয়।",
  missionTitle: "আমাদের লক্ষ্য (Mission)",
  missionText:
    "শিক্ষা বৃত্তি, প্রাথমিক স্বাস্থ্যসেবা, দুর্যোগকালীন জরুরি সহায়তা ও আত্মকর্মসংস্থানের মাধ্যমে অসহায় পরিবারগুলোকে মর্যাদাপূর্ণ ও স্বনির্ভর জীবন গড়তে সহায়তা করা।",
  visionTitle: "আমাদের স্বপ্ন (Vision)",
  visionText:
    "এমন একটি মানবিক, শিক্ষিত ও দায়িত্বশীল সমাজ গড়ে তোলা যেখানে প্রতিটি মানুষ মৌলিক অধিকার ও সমান সুযোগ নিয়ে নিরাপদে বসবাস করতে পারবে।",
  commitmentTitle: "আমাদের অঙ্গীকার",
  commitmentText:
    "প্রতিটি অনুদানের শতভাগ স্বচ্ছ হিসাব, যাচাইকৃত উপকারভোগী নির্বাচন এবং মাঠ পর্যায়ে সরাসরি বাস্তবায়নের মাধ্যমে জনগণের আস্থা অটুট রাখা।",
} as const;
