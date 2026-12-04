/**
 * Demonstration impact stories for KJFR & Roumari community initiatives.
 * Sample editorial entries only — does not claim verified production figures.
 */

export interface EditorialImpactStory {
  id: string;
  slug: string;
  category: string;
  beneficiaryLabel: string;
  title: string;
  shortDescription: string;
  location: string;
  imageUrl: string;
  imageAlt: string;
  isFeatured?: boolean;
}

export const DEMO_IMPACT_STORIES_HEADER = {
  eyebrow: "REAL IMPACT STORIES",
  title: "মানুষের জীবনে পরিবর্তনের গল্প",
  description:
    "আপনার অনুদান ও ভালোবাসায় কীভাবে অসহায় পরিবারগুলো নতুন জীবনের পথে এগিয়ে যাচ্ছে তার নির্বাচিত কিছু উদাহরণ।",
  ctaLabel: "সকল গল্প পড়ুন",
  ctaHref: "/beneficiary-stories",
} as const;

export const DEMO_IMPACT_STORIES: EditorialImpactStory[] = [
  {
    id: "demo-story-1",
    slug: "rohmot-ali-self-reliance-livestock",
    category: "কর্জে হাসানা ও জীবিকায়ন",
    beneficiaryLabel: "উপকারভোগী পরিবার (নমুনা গল্প)",
    title: "সুদমুক্ত কর্জে হাসানা ও সেলাই কর্মসংস্থানে স্বনির্ভরতার পথে একটি পরিবার",
    shortDescription:
      "নদীভাঙনে ঘরবাড়ি ও আয়ের পথ হারিয়ে অনিশ্চয়তায় পড়েছিল পরিবারটি। সুদমুক্ত পুঁজি ও সেলাই উপকরণ সহায়তা পেয়ে এখন ঘরে বসেই নিয়মিত আয় ও সন্তানদের পড়াশোনা চালিয়ে যাচ্ছেন।",
    location: "রৌমারী সদর, কুড়িগ্রাম",
    imageUrl: "/images/story-growth-fund.jpg",
    imageAlt: "স্বনির্ভরতা ও ক্ষুদ্র কর্মসংস্থান সহায়তার প্রতীকী দৃশ্য",
    isFeatured: true,
  },
  {
    id: "demo-story-2",
    slug: "mehedi-hasan-education-scholarship",
    category: "শিক্ষা সহায়তা",
    beneficiaryLabel: "চরাঞ্চলের শিক্ষার্থী (নমুনা গল্প)",
    title: "অসচ্ছল মেধাবী শিক্ষার্থীদের পাঠ্যবই ও বৃত্তিতে পড়াশোনা অব্যাহত রাখা",
    shortDescription:
      "পরিবারের আর্থিক টানাপোড়েনের কারণে চরাঞ্চলের অনেক শিক্ষার্থীর মাধ্যমিক পড়াশোনা বন্ধ হওয়ার ঝুঁকি তৈরি হয়। নিয়মিত শিক্ষা উপকরণ ও বৃত্তি সহায়তা তাদের স্কুলে ধরে রাখছে।",
    location: "শৌলমারী চর, রৌমারী",
    imageUrl: "/images/about-community.jpg",
    imageAlt: "শিক্ষা সহায়তা ও শিক্ষার্থী বৃত্তি কার্যক্রমের দৃশ্য",
    isFeatured: false,
  },
  {
    id: "demo-story-3",
    slug: "char-clean-water-tubewell-installation",
    category: "বিশুদ্ধ পানি ও স্বাস্থ্য",
    beneficiaryLabel: "চর বাঘমারা community (নমুনা গল্প)",
    title: "বন্যাকবলিত চরাঞ্চলে উঁচু বেসসহ বিশুদ্ধ পানির নলকূপ ও স্বাস্থ্য সুরক্ষা",
    shortDescription:
      "বর্ষাকালে পানিবাহিত রোগ প্রতিরোধে ৪০টিরও বেশি পরিবারের ব্যবহারের জন্য উঁচু কংক্রিট প্ল্যাটফর্মসহ নিরাপদ পানির ব্যবস্থা নিশ্চিত করা হয়েছে।",
    location: "চর বাঘমারা, রৌমারী",
    imageUrl: "/images/hero-foundation.jpg",
    imageAlt: "গ্রামীণ জনগোষ্ঠীর বিশুদ্ধ পানি ও স্বাস্থ্য সুরক্ষা উদ্যোগ",
    isFeatured: false,
  },
];
