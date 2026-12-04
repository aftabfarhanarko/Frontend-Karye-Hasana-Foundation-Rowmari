/**
 * Local mock campaigns data (demonstration targets and collected figures).
 */

export interface EditorialCampaignMock {
  id: string;
  slug: string;
  category: string;
  title: string;
  summary: string;
  imageUrl: string;
  imageAlt: string;
  targetAmount: number;
  raisedAmount: number;
  supporterCount: number;
  fundId: string;
  isFeatured?: boolean;
}

export const DEMO_CAMPAIGNS_HEADER = {
  eyebrow: "ACTIVE CAMPAIGNS",
  title: "আপনার সহযোগিতায় এগিয়ে যাক মানবিক উদ্যোগ",
  subtitle: "নমুনা তহবিল সংগ্রহ লক্ষ্যমাত্রা ও চলমান মানবিক প্রচেষ্টার সংক্ষিপ্ত বিবরণ।",
} as const;

export const DEMO_ACTIVE_CAMPAIGNS: EditorialCampaignMock[] = [
  {
    id: "camp-1",
    slug: "karye-hasana-self-reliance-drive-2026",
    category: "স্বনির্ভরতা ক্যাম্পেইন",
    title: "নদীভাঙনে ক্ষতিগ্রস্ত পরিবারগুলোকে সুদমুক্ত কর্জে হাসানা ও কর্মসংস্থান সহায়তা",
    summary:
      "রৌমারীর নদীভাঙনে ক্ষতিগ্রস্ত পরিবারগুলোকে সুদমুক্ত পুঁজি, সেলাই মেশিন এবং ক্ষুদ্র ব্যবসার উপকরণ প্রদানের মাধ্যমে মর্যাদাপূর্ণ কর্মসংস্থান গড়ে তোলার বিশেষ উদ্যোগ।",
    imageUrl: "/images/story-growth-fund.jpg",
    imageAlt: "সুদমুক্ত কর্জে হাসানা ও কর্মসংস্থান ক্যাম্পেইন",
    targetAmount: 1000000,
    raisedAmount: 645000,
    supporterCount: 182,
    fundId: "fund-karye-hasana",
    isFeatured: true,
  },
  {
    id: "camp-2",
    slug: "winter-blanket-and-medical-drive",
    category: "জরুরি ত্রাণ",
    title: "চরাঞ্চলের অসহায় পরিবারের জন্য শীতবস্ত্র ও প্রাথমিক চিকিৎসা ক্যাম্প",
    summary:
      "ব্রহ্মপুত্রের দুর্গম চর এলাকায় প্রবীণ, নারী ও শিশুদের মাঝে কম্বল বিতরণ এবং বিনামূল্যে স্বাস্থ্যসেবা নিশ্চিতকরণ।",
    imageUrl: "/images/hero-foundation.jpg",
    imageAlt: "শীতবস্ত্র ও প্রাথমিক স্বাস্থ্য ক্যাম্পেইন",
    targetAmount: 500000,
    raisedAmount: 340000,
    supporterCount: 124,
    fundId: "fund-disaster-relief",
    isFeatured: false,
  },
  {
    id: "camp-3",
    slug: "char-student-scholarship-fund-2026",
    category: "শিক্ষা সহায়তা",
    title: "সুবিধাবঞ্চিত শিক্ষার্থীদের বার্ষিক শিক্ষা উপকরণ ও বৃত্তি সহায়তা",
    summary:
      "প্রাথমিক ও মাধ্যমিক পর্যায়ের এতিম ও অসচ্ছল শিক্ষার্থীদের সারা বছরের পাঠ্যবই, খাতা ও পরীক্ষার ফি সহায়তা।",
    imageUrl: "/images/about-community.jpg",
    imageAlt: "সুবিধাবঞ্চিত শিক্ষার্থী শিক্ষা সহায়তা ক্যাম্পেইন",
    targetAmount: 450000,
    raisedAmount: 295000,
    supporterCount: 98,
    fundId: "fund-education",
    isFeatured: false,
  },
];
