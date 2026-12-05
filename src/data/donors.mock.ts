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

export interface KarjeHasanaContributorMock {
  id: string;
  name: string;
  amountBdt: number;
  imageUrl: string;
  designation: string;
  location: string;
  paymentMethod: string;
  transactionId: string;
  contributedAt: string;
}

export const DEMO_KARJE_HASANA_CONTRIBUTORS_HEADER = {
  eyebrow: "KARJE HASANA FUND",
  title: "কর্জে হাসানা তহবিলে অবদানকারীগণ",
  subtitle:
    "যাঁদের আন্তরিক আর্থিক অবদানে সুদমুক্ত কর্জে হাসানা ও মানবিক সহায়তা কার্যক্রম পরিচালিত হচ্ছে।",
  ctaLabel: "বিস্তারিত তালিকা দেখুন",
  ctaHref: "/donors",
} as const;

export const DEMO_KARJE_HASANA_CONTRIBUTORS: KarjeHasanaContributorMock[] = [
  {
    id: "kh-contrib-1",
    name: "মো. আহসান হাবীব",
    amountBdt: 50000,
    imageUrl: "/images/contributors/contributor-1.jpg",
    designation: "আজীবন দাতা সদস্য",
    location: "রৌমারী, কুড়িগ্রাম",
    paymentMethod: "বিকাশ",
    transactionId: "729SQRY",
    contributedAt: "৩ ডিসেম্বর ২০২৬",
  },
  {
    id: "kh-contrib-2",
    name: "ডা. রোকসানা পারভীন",
    amountBdt: 35000,
    imageUrl: "/images/contributors/contributor-5.jpg",
    designation: "প্রধান পৃষ্ঠপোষক",
    location: "ঢাকা",
    paymentMethod: "ব্যাংক",
    transactionId: "841MKLP",
    contributedAt: "১ ডিসেম্বর ২০২৬",
  },
  {
    id: "kh-contrib-3",
    name: "মো. তানভীর আহমেদ",
    amountBdt: 25000,
    imageUrl: "/images/contributors/contributor-7.jpg",
    designation: "নিয়মিত দাতা সদস্য",
    location: "রংপুর",
    paymentMethod: "নগদ",
    transactionId: "519WXZT",
    contributedAt: "২৮ নভেম্বর ২০২৬",
  },
  {
    id: "kh-contrib-4",
    name: "ইঞ্জি. সাইদুর রহমান",
    amountBdt: 20000,
    imageUrl: "/images/contributors/contributor-8.jpg",
    designation: "পৃষ্ঠপোষক সদস্য",
    location: "বগুড়া",
    paymentMethod: "বিকাশ",
    transactionId: "392ABCN",
    contributedAt: "২৫ নভেম্বর ২০২৬",
  },
  {
    id: "kh-contrib-5",
    name: "বেগম ফাতেমা জোহরা",
    amountBdt: 15000,
    imageUrl: "/images/contributors/contributor-5.jpg",
    designation: "নিয়মিত দাতা সদস্য",
    location: "কুড়িগ্রাম",
    paymentMethod: "রকেট",
    transactionId: "614DFGH",
    contributedAt: "২১ নভেম্বর ২০২৬",
  },
  {
    id: "kh-contrib-6",
    name: "আলহাজ্ব মিজানুর রহমান",
    amountBdt: 12000,
    imageUrl: "/images/contributors/contributor-6.jpg",
    designation: "আজীবন দাতা সদস্য",
    location: "রৌমারী সদর",
    paymentMethod: "ব্যাংক",
    transactionId: "905JKLM",
    contributedAt: "১৮ নভেম্বর ২০২৬",
  },
  {
    id: "kh-contrib-7",
    name: "মো. রফিকুল ইসলাম",
    amountBdt: 10000,
    imageUrl: "/images/contributors/contributor-7.jpg",
    designation: "দাতা সদস্য",
    location: "যাদুরচর, রৌমারী",
    paymentMethod: "নগদ",
    transactionId: "248PQRS",
    contributedAt: "১৫ নভেম্বর ২০২৬",
  },
  {
    id: "kh-contrib-8",
    name: "মো. শফিকুল আলম",
    amountBdt: 5000,
    imageUrl: "/images/contributors/contributor-8.jpg",
    designation: "শুভাকাঙ্ক্ষী দাতা",
    location: "রৌমারী, কুড়িগ্রাম",
    paymentMethod: "বিকাশ",
    transactionId: "173TUVW",
    contributedAt: "১২ নভেম্বর ২০২৬",
  },
];
