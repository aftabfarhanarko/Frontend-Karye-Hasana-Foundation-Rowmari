/**
 * Demonstration community activities data for KJFR & Roumari.
 */

export interface EditorialActivityMock {
  id: string;
  slug: string;
  detailHref?: string;
  category: string;
  title: string;
  description: string;
  location: string;
  dateLabel: string;
  beneficiarySummary: string;
  imageUrl: string;
  imageAlt: string;
}

export const DEMO_ACTIVITIES_HEADER = {
  eyebrow: "OUR ACTIVITIES",
  title: "চলমান কার্যক্রমসমূহ",
  description: "কর্জে হাসানা ফাউন্ডেশন রৌমারীর নিয়মিত মানবিক, শিক্ষা ও স্বনির্ভরতা কর্মসূচিসমূহ।",
  ctaLabel: "সকল কার্যক্রম দেখুন",
  ctaHref: "/activities",
} as const;

export const DEMO_ONGOING_ACTIVITIES: EditorialActivityMock[] = [
  {
    id: "act-1",
    slug: "green-roumari-tree-plantation-and-livelihood",
    detailHref: "/activities/green-roumari-tree-plantation-and-livelihood",
    category: "নিয়মিত কার্যক্রম",
    title: "স্বাবলম্বীকরণ",
    description:
      "এই কর্মসূচির আওতায় কর্মক্ষম দরিদ্র ও অসহায় পরিবারকে সুদমুক্ত পুঁজি এবং উপার্জন উপকরণ দেওয়া হয়।",
    location: "রৌমারী উপজেলা, কুড়িগ্রাম",
    dateLabel: "চলমান (২০২৬)",
    beneficiarySummary: "৪৫+ নমুনা পরিবারভুক্ত",
    imageUrl: "/images/story-growth-fund.jpg",
    imageAlt: "কর্জে হাসানা স্বনির্ভরতা ও কৃষি জীবিকায়ন উদ্যোগ",
  },
  {
    id: "act-2",
    slug: "roumari-student-scholarship-program-2026",
    detailHref: "/activities/roumari-student-scholarship-program-2026",
    category: "নিয়মিত কার্যক্রম",
    title: "শিক্ষা সহায়তা ও বৃত্তি",
    description:
      "প্রত্যন্ত চরাঞ্চলের অসচ্ছল ও মেধাবী শিক্ষার্থীদের পাঠ্যবই, শিক্ষা উপকরণ এবং নিয়মিত উপবৃত্তি সহায়তা।",
    location: "শৌলমারী ও চর এলাকা",
    dateLabel: "চলমান (২০২৬)",
    beneficiarySummary: "১২০+ নমুনা শিক্ষার্থী",
    imageUrl: "/images/about-community.jpg",
    imageAlt: "সুবিধাবঞ্চিত শিক্ষার্থীদের মাঝে শিক্ষা উপকরণ বিতরণ",
  },
  {
    id: "act-3",
    slug: "winter-blanket-and-emergency-medical-camp",
    detailHref: "/activities/winter-blanket-and-emergency-medical-camp",
    category: "জরুরি কার্যক্রম",
    title: "শীতবস্ত্র ও স্বাস্থ্য ক্যাম্প",
    description:
      "তীব্র শীতে প্রবীণ ও শিশুদের সুরক্ষায় শীতবস্ত্র বিতরণ এবং চরাঞ্চলে চিকিৎসকের পরামর্শ ও ঔষধ সরবরাহ।",
    location: "যাদুরচর ও বন্দবেড় ইউনিয়ন",
    dateLabel: "নভেম্বর–ডিসেম্বর ২০২৬",
    beneficiarySummary: "২০০+ নমুনা উপকারভোগী",
    imageUrl: "/images/hero-foundation.jpg",
    imageAlt: "শীতবস্ত্র ও প্রাথমিক স্বাস্থ্যসেবা ক্যাম্পের কার্যক্রম",
  },
  {
    id: "act-4",
    slug: "clean-water-and-tubewell-support",
    detailHref: "/activities",
    category: "নিয়মিত কার্যক্রম",
    title: "বিশুদ্ধ পানি ও নলকূপ",
    description:
      "নদীভাঙন ও বন্যাকবলিত চরাঞ্চলের পরিবারগুলোর জন্য নিরাপদ পানীয় জলের নলকূপ স্থাপন ও সংস্কার।",
    location: "রৌমারী চরাঞ্চল",
    dateLabel: "চলমান (২০২৬)",
    beneficiarySummary: "৮০+ পরিবার",
    imageUrl: "/images/hero-bg.jpg",
    imageAlt: "বিশুদ্ধ পানীয় জল ও নলকূপ স্থাপন কার্যক্রম",
  },
  {
    id: "act-5",
    slug: "emergency-disaster-relief",
    detailHref: "/activities",
    category: "জরুরি কার্যক্রম",
    title: "দুর্যোগ ও ত্রাণ সহায়তা",
    description:
      "বন্যা ও নদীভাঙনে ক্ষতিগ্রস্ত অসহায় পরিবারগুলোর মাঝে দ্রুত শুকনো খাবার ও প্রয়োজনীয় সামগ্রী পৌঁছে দেওয়া।",
    location: "কুড়িগ্রাম ও রৌমারী",
    dateLabel: "চলমান (২০২৬)",
    beneficiarySummary: "১৫০+ পরিবার",
    imageUrl: "/images/hero-founder-banner.jpg",
    imageAlt: "দুর্যোগ ও জরুরি ত্রাণ সহায়তা কার্যক্রম",
  },
];
