/**
 * Fictional demonstration Advisory Board profiles with neutral portrait placeholders.
 */

export interface EditorialAdvisorMock {
  id: string;
  slug: string;
  fullName: string;
  designation: string;
  affiliation: string;
  shortDescription: string;
  portraitUrl: string;
}

export const DEMO_ADVISORS_HEADER = {
  eyebrow: "ADVISORY BOARD",
  title: "আমাদের সম্মানিত উপদেষ্টামণ্ডলী",
  subtitle:
    "ফাউন্ডেশনের নীতিমালা, স্বচ্ছতা ও সামাজিক কার্যক্রম পরিচালনায় অভিজ্ঞ উপদেষ্টামণ্ডলীর দিকনির্দেশনা (নমুনা প্রোফাইল)।",
  viewAllLabel: "সকল উপদেষ্টা দেখুন",
  viewAllHref: "/advisors",
} as const;

export const DEMO_ADVISORY_BOARD: EditorialAdvisorMock[] = [
  {
    id: "adv-sample-1",
    slug: "prof-dr-mahmudul-hasan",
    fullName: "অধ্যাপক ড. সামিউল হক (নমুনা)",
    designation: "প্রধান উপদেষ্টা ও শিক্ষাবিদ",
    affiliation: "উত্তরাঞ্চল শিক্ষা গবেষণা ফোরাম",
    shortDescription:
      "গ্রামীণ শিক্ষা নীতিমালা প্রণয়ন ও সুবিধাবঞ্চিত শিক্ষার্থী বৃত্তি যাচাইয়ে পরামর্শ প্রদান করেন।",
    portraitUrl: "/images/contributors/contributor-6.jpg",
  },
  {
    id: "adv-sample-2",
    slug: "dr-nasreen-sultana",
    fullName: "ডা. আনজুমান আরা (নমুনা)",
    designation: "স্বাস্থ্য ও পুষ্টি উপদেষ্টা",
    affiliation: "কমিউনিটি স্বাস্থ্য উদ্যোগ",
    shortDescription:
      "চরাঞ্চলের মা ও শিশু স্বাস্থ্য সুরক্ষা এবং ভ্রাম্যমাণ মেডিকেল ক্যাম্প আয়োজনে দিকনির্দেশনা দেন।",
    portraitUrl: "/images/contributors/contributor-5.jpg",
  },
  {
    id: "adv-sample-3",
    slug: "advocate-tariqul-islam",
    fullName: "অ্যাডভোকেট মোস্তাফিজুর রহমান (নমুনা)",
    designation: "আইনি ও স্বচ্ছতা উপদেষ্টা",
    affiliation: "সামাজিক আইন সহায়তা প্যানেল",
    shortDescription:
      "অলাভজনক সংস্থার বিধিবিধান ও বার্ষিক আর্থিক নিরীক্ষা কমপ্লায়েন্স নিশ্চিতকরণে পরামর্শ দেন।",
    portraitUrl: "/images/contributors/contributor-7.jpg",
  },
  {
    id: "adv-sample-4",
    slug: "engr-kamrul-alam",
    fullName: "প্রকৌশলী হাবিবুল্লাহ (নমুনা)",
    designation: "দুর্যোগ ও অবকাঠামো উপদেষ্টা",
    affiliation: "নদী তীরবর্তী টেকসই উন্নয়ন কেন্দ্র",
    shortDescription:
      "বন্যা সহনশীল নিরাপদ পানির নলকূপ ও চরাঞ্চলের জরুরি আশ্রয় কাঠামো বিষয়ে কারিগরি পরামর্শ দেন।",
    portraitUrl: "/images/contributors/contributor-8.jpg",
  },
];
