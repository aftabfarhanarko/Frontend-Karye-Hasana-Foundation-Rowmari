/**
 * Fictional sample donor directory entries for KJFR UI demonstration.
 * These entries are sample placeholders and do not represent verified public records.
 */

export interface EditorialDonorMock {
  id: string;
  name: string;
  category: string;
  year: string;
  supportedActivity: string;
  location: string;
}

export const DEMO_DONORS_HEADER = {
  eyebrow: "OUR SUPPORTERS",
  title: "সম্মানিত দাতা সদস্য ও পৃষ্ঠপোষকবৃন্দ",
  subtitle:
    "যাঁদের নিয়মিত অবদান ও আন্তরিক সহযোগিতায় মানবিক কার্যক্রম এগিয়ে চলছে (নমুনা তালিকা)।",
  ctaLabel: "দাতা সদস্য তালিকায় যোগ দিন",
  ctaHref: "/donors",
} as const;

export const DEMO_DONOR_RECOGNITION: EditorialDonorMock[] = [
  {
    id: "demo-donor-1",
    name: "নমুনা দাতা সদস্য — ০১ (আহসান হাবীব)",
    category: "আজীবন দাতা সদস্য",
    year: "২০২৩",
    supportedActivity: "কর্জে হাসানা তহবিল",
    location: "রৌমারী, কুড়িগ্রাম",
  },
  {
    id: "demo-donor-2",
    name: "নমুনা দাতা সদস্য — ০২ (ডা. রোকসানা পারভীন)",
    category: "প্রধান পৃষ্ঠপোষক",
    year: "২০২৪",
    supportedActivity: "চিকিৎসা ও চক্ষু শিবির",
    location: "ঢাকা",
  },
  {
    id: "demo-donor-3",
    name: "নমুনা দাতা সদস্য — ০৩ (মো. তানভীর আহমেদ)",
    category: "নিয়মিত দাতা সদস্য",
    year: "২০২৪",
    supportedActivity: "শিক্ষা বৃত্তি তহবিল",
    location: "রংপুর",
  },
  {
    id: "demo-donor-4",
    name: "নমুনা দাতা সদস্য — ০৪ (ইঞ্জি. সাইদুর রহমান)",
    category: "পৃষ্ঠপোষক সদস্য",
    year: "২০২৫",
    supportedActivity: "বিশুদ্ধ পানি ও নলকূপ",
    location: "বগুড়া",
  },
  {
    id: "demo-donor-5",
    name: "নমুনা দাতা সদস্য — ০৫ (বেগম ফাতেমা জোহরা)",
    category: "নিয়মিত দাতা সদস্য",
    year: "২০২৫",
    supportedActivity: "শীতকালীন ত্রাণ তহবিল",
    location: "কুড়িগ্রাম",
  },
  {
    id: "demo-donor-6",
    name: "নমুনা দাতা সদস্য — ০৬ (আলহাজ্ব মিজানুর রহমান)",
    category: "আজীবন দাতা সদস্য",
    year: "২০২২",
    supportedActivity: "সাধারণ জনকল্যাণ তহবিল",
    location: "রৌমারী সদর",
  },
];
