/**
 * Organization overview & core focus areas (local demonstration content for KJFR).
 */

export interface FocusAreaMock {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: "hand-coins" | "book-heart" | "sprout";
}

export const DEMO_ORGANIZATION_OVERVIEW = {
  eyebrow: "ABOUT OUR FOUNDATION",
  title: "মানবতার সেবায় স্বচ্ছ ও মর্যাদাপূর্ণ সামাজিক উদ্যোগ",
  description:
    "কুড়িগ্রামের রৌমারী ও ব্রহ্মপুত্র চরাঞ্চলের সুবিধাবঞ্চিত মানুষের মৌলিক চাহিদা পূরণ, সুদমুক্ত কর্জে হাসানা সহায়তা, শিক্ষার প্রসার এবং টেকসই স্বনির্ভরতা অর্জনে কর্জে হাসানা ফাউন্ডেশন রৌমারী কাজ করে যাচ্ছে। প্রতিটি অনুদান স্বচ্ছ হিসাব ও যাচাইকৃত মাঠ পর্যবেক্ষণের মাধ্যমে পৌঁছে দেওয়া হয়।",
  learnMoreLabel: "আমাদের সম্পর্কে আরও জানুন",
  learnMoreHref: "/about",
  imageUrl: "/images/about-community.jpg",
  imageAlt: "কর্জে হাসানা ফাউন্ডেশন রৌমারীর মাঠ পর্যায়ের শিক্ষা ও মানবিক সহায়তা কার্যক্রম",
  captionLocation: "রৌমারী, কুড়িগ্রাম",
} as const;

export const DEMO_FOCUS_AREAS: FocusAreaMock[] = [
  {
    id: "focus-qard",
    number: "০১",
    title: "সুদমুক্ত কর্জে হাসানা",
    description:
      "সুদের বোঝা ছাড়াই ক্ষুদ্র ব্যবসা, কৃষি ও কর্মসংস্থানের জন্য পরিশ্রমী পরিবারকে মর্যাদাপূর্ণ পুঁজি সহায়তা প্রদান।",
    icon: "hand-coins",
  },
  {
    id: "focus-edu-health",
    number: "০২",
    title: "শিক্ষা ও স্বাস্থ্য সহায়তা",
    description:
      "এতিম ও অসচ্ছল শিক্ষার্থীদের বৃত্তি, পাঠ্যবই এবং দরিদ্র রোগীদের জরুরি চিকিৎসাসেবা ও ঔষধ সরবরাহ।",
    icon: "book-heart",
  },
  {
    id: "focus-livelihood",
    number: "০৩",
    title: "মানবিক উন্নয়ন ও স্বনির্ভরতা",
    description:
      "বন্যা ও শীতকালীন জরুরি ত্রাণের পাশাপাশি দীর্ঘমেয়াদী জীবিকায়ন ও বিশুদ্ধ পানির স্থায়ী ব্যবস্থা গড়ে তোলা।",
    icon: "sprout",
  },
];
