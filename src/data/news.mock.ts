/**
 * Local mock news articles for KJFR editorial newsroom section.
 */

export interface EditorialNewsMock {
  id: string;
  category: string;
  dateLabel: string;
  headline: string;
  summary: string;
  imageUrl: string;
  imageAlt: string;
  href: string;
  isFeatured?: boolean;
}

export const DEMO_NEWS_HEADER = {
  eyebrow: "LATEST NEWS",
  title: "সর্বশেষ সংবাদ ও কার্যক্রম আপডেট",
  subtitle: "সাম্প্রতিক ঘোষণা, বিতরণ সময়সূচি এবং মাঠ পর্যায়ের হালনাগাদ তথ্য।",
  viewAllLabel: "সকল নোটিশ ও আপডেট",
  viewAllHref: "/notices",
} as const;

export const DEMO_NEWS_UPDATES: EditorialNewsMock[] = [
  {
    id: "news-1",
    category: "বিজ্ঞপ্তি",
    dateLabel: "২৮ নভেম্বর ২০২৬",
    headline: "শীতকালীন কম্বল বিতরণ ও ভ্রাম্যমাণ মেডিকেল ক্যাম্প ২০২৬-এর প্রস্তুতি শুরু",
    summary:
      "আসন্ন শীতে যাদুরচর, বন্দবেড় ও শৌলমারী চরাঞ্চলের প্রবীণ ও শিশুদের মাঝে কম্বল বিতরণ এবং ফ্রি স্বাস্থ্য ক্যাম্প পরিচালনার জন্য প্রাথমিক তালিকা যাচাই শুরু হয়েছে।",
    imageUrl: "/images/hero-foundation.jpg",
    imageAlt: "শীতকালীন ত্রাণ ও স্বাস্থ্যসেবা ক্যাম্পের প্রস্তুতি",
    href: "/activities/winter-blanket-and-emergency-medical-camp",
    isFeatured: true,
  },
  {
    id: "news-2",
    category: "কার্যক্রম আপডেট",
    dateLabel: "১৫ নভেম্বর ২০২৬",
    headline: "ক্ষুদ্র উদ্যোক্তা পরিবারগুলোর জন্য নতুন সুদমুক্ত কর্জে হাসানা তহবিল অনুমোদন",
    summary:
      "সেলাই কর্মসংস্থান, সবজি চাষ ও ক্ষুদ্র ব্যবসার জন্য নতুন পরিবারগুলোর মাঝে সুদমুক্ত মূলধন সহায়তা বরাদ্দ করা হয়েছে।",
    imageUrl: "/images/story-growth-fund.jpg",
    imageAlt: "কর্জে হাসানা ক্ষুদ্র উদ্যোক্তা সহায়তা",
    href: "/activities/green-roumari-tree-plantation-and-livelihood",
    isFeatured: false,
  },
  {
    id: "news-3",
    category: "শিক্ষা",
    dateLabel: "৩০ অক্টোবর ২০২৬",
    headline: "২০২৬ সালের চরাঞ্চল শিক্ষার্থী শিক্ষা বৃত্তি ও পাঠ্যবই বিতরণ সম্পন্ন",
    summary:
      "রৌমারীর ১২টি প্রাথমিক ও মাধ্যমিক বিদ্যালয়ের সুবিধাবঞ্চিত শিক্ষার্থীদের মাঝে পাঠ্যবই, খাতা ও শিক্ষা সামগ্রী পৌঁছে দেওয়া হয়েছে।",
    imageUrl: "/images/about-community.jpg",
    imageAlt: "শিক্ষা বৃত্তি ও পাঠ্যবই বিতরণ কার্যক্রম",
    href: "/activities/roumari-student-scholarship-program-2026",
    isFeatured: false,
  },
];
