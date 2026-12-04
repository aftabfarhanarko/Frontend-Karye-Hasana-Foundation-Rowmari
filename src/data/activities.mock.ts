/**
 * Demonstration community activities data for KJFR & Roumari.
 */

export interface EditorialActivityMock {
  id: string;
  slug: string;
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
  title: "মানুষের পাশে, প্রতিটি উদ্যোগে",
  description: "শিক্ষা, সুদমুক্ত কর্জে হাসানা ও জরুরি ত্রাণ নিয়ে পরিচালিত মানবিক কার্যক্রম।",
  ctaLabel: "সকল কার্যক্রম দেখুন",
  ctaHref: "/activities",
} as const;

export const DEMO_ONGOING_ACTIVITIES: EditorialActivityMock[] = [
  {
    id: "act-1",
    slug: "green-roumari-tree-plantation-and-livelihood",
    category: "কর্জে হাসানা ও জীবিকায়ন",
    title: "কর্জে হাসানা স্বনির্ভরতা ও কৃষি জীবিকায়ন কর্মসূচি",
    description:
      "সুদমুক্ত মূলধন সহায়তা, বৃক্ষরোপণ এবং বসতভিটায় মৌসুমি সবজি চাষের মাধ্যমে প্রান্তিক পরিবারের স্থায়ী আয় বৃদ্ধিতে সহায়তা।",
    location: "রৌমারী উপজেলা, কুড়িগ্রাম",
    dateLabel: "চলমান (২০২৬)",
    beneficiarySummary: "৪৫+ নমুনা পরিবারভুক্ত",
    imageUrl: "/images/story-growth-fund.jpg",
    imageAlt: "কর্জে হাসানা স্বনির্ভরতা ও কৃষি জীবিকায়ন উদ্যোগ",
  },
  {
    id: "act-2",
    slug: "roumari-student-scholarship-program-2026",
    category: "শিক্ষা সহায়তা",
    title: "সুবিধাবঞ্চিত শিক্ষার্থী শিক্ষা বৃত্তি ও উপকরণ বিতরণ",
    description:
      "প্রত্যন্ত চরাঞ্চলের বিদ্যালয় ও কলেজগামী শিক্ষার্থীদের মাঝে পাঠ্যবই, খাতা-কলম, স্কুল ব্যাগ এবং মাসিক উপবৃত্তি সহায়তা।",
    location: "শৌলমারী ও চর এলাকা",
    dateLabel: "চলমান (২০২৬)",
    beneficiarySummary: "১২০+ নমুনা শিক্ষার্থী",
    imageUrl: "/images/about-community.jpg",
    imageAlt: "সুবিধাবঞ্চিত শিক্ষার্থীদের মাঝে শিক্ষা উপকরণ বিতরণ",
  },
  {
    id: "act-3",
    slug: "winter-blanket-and-emergency-medical-camp",
    category: "ত্রাণ ও স্বাস্থ্য",
    title: "শীতবস্ত্র বিতরণ ও ভ্রাম্যমাণ প্রাথমিক স্বাস্থ্য ক্যাম্প",
    description:
      "তীব্র শীতে প্রবীণ ও শিশুদের সুরক্ষায় শীতবস্ত্র বিতরণ এবং দুর্গম চরাঞ্চলে চিকিৎসকের পরামর্শ ও প্রয়োজনীয় ঔষধ সরবরাহ।",
    location: "যাদুরচর ও বন্দবেড় ইউনিয়ন",
    dateLabel: "নভেম্বর–ডিসেম্বর ২০২৬",
    beneficiarySummary: "২০০+ নমুনা উপকারভোগী",
    imageUrl: "/images/hero-foundation.jpg",
    imageAlt: "শীতবস্ত্র ও প্রাথমিক স্বাস্থ্যসেবা ক্যাম্পের কার্যক্রম",
  },
];
