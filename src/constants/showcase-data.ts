import type {
  Activity,
  Advisor,
  BeneficiaryStory,
  DonationFund,
  HeroContent,
  ImpactStatisticsResponse,
  PartnerOrganization,
  PaymentMethod,
} from "@/types/api";

export const SHOWCASE_HERO: HeroContent = {
  id: "hero-primary",
  badgeText: "মানবতার সেবায় নিবেদিত",
  headline: "মানবতার পাশে দাঁড়ান, গড়ে তুলুন স্বনির্ভর রৌমারী",
  description:
    "শিক্ষা বৃত্তি, দুর্যোগকালীন জরুরি ত্রাণ, বিশুদ্ধ পানি ও টেকসই জীবিকায়নের মাধ্যমে রৌমারী ও পার্শ্ববর্তী চর অঞ্চলের অসহায় পরিবারের পাশে আছে রৌমারী জনকল্যাণ ওয়েলফেয়ার ফাউন্ডেশন।",
  imageUrl: "/images/hero-foundation.jpg",
  imageAlt: "রৌমারী জনকল্যাণ ওয়েলফেয়ার ফাউন্ডেশনের স্বেচ্ছাসেবী প্রতিনিধি",
  primaryCta: {
    label: "অনুদান দিন",
    href: "/donate",
  },
  secondaryCta: {
    label: "কার্যক্রম দেখুন",
    href: "/activities",
  },
};

export const SHOWCASE_DONATION_FUNDS: DonationFund[] = [
  {
    id: "fund-education",
    slug: "education-scholarship-fund",
    title: "মেধাবী ও দরিদ্র শিক্ষার্থী শিক্ষা বৃত্তি তহবিল",
    shortDescription:
      "সুবিধাবঞ্চিত ও এতিম শিক্ষার্থীদের বই, খাতা, স্কুল ড্রেস এবং মাসিক শিক্ষা বৃত্তি প্রদান।",
    description:
      "রৌমারী ও চর এলাকার আর্থিকভাবে অসচ্ছল মেধাবী শিক্ষার্থীরা যেন অর্থের অভাবে পড়াশোনা বন্ধ না করে, সেজন্য নিয়মিত শিক্ষা উপকরণ ও বৃত্তি সহায়তা প্রদান করা হয়।",
    imageUrl: "/images/about-community.jpg",
    minAmount: 100,
    suggestedAmounts: [500, 1000, 2500, 5000],
    isActive: true,
    isPublished: true,
    isDonationEnabled: true,
    displayOrder: 1,
  },
  {
    id: "fund-zakat-livelihood",
    slug: "zakat-sustainable-livelihood",
    title: "যাকাত ও টেকসই স্বনির্ভরতা তহবিল",
    shortDescription:
      "অসহায় পরিবারের স্থায়ী আয়ের উৎস তৈরিতে সেলাই মেশিন, গবাদিপশু ও ক্ষুদ্র ব্যবসার পুঁজি সহায়তা।",
    description:
      "এককালীন সাহায্যের পাশাপাশি দরিদ্র পরিবারগুলোকে নিজের পায়ে দাঁড়াতে কর্মসংস্থানমূলক উপকরণ ও কারিগরি প্রশিক্ষণ দিয়ে স্বনির্ভর করে তোলার বিশেষ তহবিল।",
    imageUrl: "/images/story-growth-fund.jpg",
    minAmount: 500,
    suggestedAmounts: [1000, 2500, 5000, 10000],
    isActive: true,
    isPublished: true,
    isDonationEnabled: true,
    displayOrder: 2,
  },
  {
    id: "fund-disaster-relief",
    slug: "flood-and-winter-relief",
    title: "বন্যা ও শীতকালীন জরুরি ত্রাণ তহবিল",
    shortDescription:
      "নদীভাঙন ও বন্যাকবলিত চরাঞ্চলের মানুষের জন্য শুকনো খাবার, বিশুদ্ধ পানি, ওষুধ ও শীতবস্ত্র বিতরণ।",
    description:
      "প্রতি বছর ব্রহ্মপুত্র তীরবর্তী রৌমারীর মানুষ বন্যা ও তীব্র শীতে ক্ষতিগ্রস্ত হয়। এই তহবিল থেকে তাৎক্ষণিক জরুরি খাদ্য ও চিকিৎসাসেবা পৌঁছে দেওয়া হয়।",
    imageUrl: "/images/hero-foundation.jpg",
    minAmount: 100,
    suggestedAmounts: [500, 1000, 2000, 5000],
    isActive: true,
    isPublished: true,
    isDonationEnabled: true,
    displayOrder: 3,
  },
  {
    id: "fund-general",
    slug: "general-welfare-fund",
    title: "সাধারণ জনকল্যাণ ও চিকিৎসা সহায়তা তহবিল",
    shortDescription:
      "অসুস্থ ও অসহায় রোগীদের জরুরি চিকিৎসা, ওষুধ এবং সাধারণ মানবিক সহায়তা কার্যক্রম।",
    description:
      "ফাউন্ডেশনের যেকোনো জরুরি মানবিক আবেদন, অসহায় রোগীর চিকিৎসা ব্যয় এবং সামাজিক উন্নয়ন প্রকল্পে এ তহবিল ব্যয় করা হয়।",
    imageUrl: "/images/story-growth-fund.jpg",
    minAmount: 100,
    suggestedAmounts: [500, 1000, 2500, 5000],
    isActive: true,
    isPublished: true,
    isDonationEnabled: true,
    displayOrder: 4,
  },
];

export const SHOWCASE_IMPACT_STATS: ImpactStatisticsResponse = {
  title: "আমাদের কার্যক্রমে অর্জিত মানবিক প্রভাব",
  subtitle:
    "আপনার প্রতিটি ক্ষুদ্র অনুদান মাঠ পর্যায়ে যাচাইকৃত মানুষের জীবনে বাস্তব পরিবর্তন এনে দিচ্ছে।",
  ctaLabel: "বিস্তারিত দেখুন",
  ctaHref: "/beneficiary-stories",
  items: [
    {
      id: "stat-beneficiaries",
      label: "উপকারভোগী পরিবার",
      value: "১,৮৫০+",
      icon: "users",
      description: "সরাসরি খাদ্য, শিক্ষা ও জীবিকা সহায়তাপ্রাপ্ত পরিবার",
    },
    {
      id: "stat-projects",
      label: "সম্পন্ন প্রকল্প",
      value: "৪২+",
      icon: "folder-check",
      description: "রৌমারী ও চর অঞ্চলে বাস্তবায়িত কল্যাণমূলক প্রকল্প",
    },
    {
      id: "stat-students",
      label: "শিক্ষা সহায়তা",
      value: "৩২০+",
      icon: "graduation-cap",
      description: "নিয়মিত বৃত্তি ও শিক্ষা উপকরণপ্রাপ্ত শিক্ষার্থী",
    },
    {
      id: "stat-volunteers",
      label: "সক্রিয় স্বেচ্ছাসেবক",
      value: "৯৫+",
      icon: "heart-handshake",
      description: "মাঠ পর্যায়ে যাচাই ও বিতরণে নিযুক্ত স্বেচ্ছাসেবী",
    },
  ],
};

export const SHOWCASE_BENEFICIARY_STORIES: BeneficiaryStory[] = [
  {
    id: "story-1",
    slug: "rohmot-ali-self-reliance-livestock",
    title: "সেলাই মেশিন ও ক্ষুদ্র পুঁজিতে স্বনির্ভর রাবেয়া খাতুনের সংসার",
    shortDescription:
      "স্বামী হারানোর পর দুই সন্তান নিয়ে চরম অনিশ্চয়তায় ছিলেন রাবেয়া খাতুন। ফাউন্ডেশনের স্বনির্ভরতা তহবিল থেকে সেলাই মেশিন ও প্রশিক্ষণ পেয়ে তিনি এখন নিয়মিত উপার্জন করছেন।",
    fullStory:
      "রৌমারী সদর ইউনিয়নের বাসিন্দা রাবেয়া খাতুন ২০২৪ সালের বন্যায় ঘরবাড়ি ও আয়ের একমাত্র পথ হারিয়ে বিপাকে পড়েন। স্থানীয় স্বেচ্ছাসেবকদের যাচাই শেষে তাঁকে RJF স্বনির্ভরতা তহবিল থেকে একটি আধুনিক সেলাই মেশিন এবং প্রাথমিক কাপড়ের পুঁজি প্রদান করা হয়।\n\nবর্তমানে তিনি নিজ বাড়িতে বসেই প্রতিবেশীদের পোশাক সেলাই করে মাসে সন্তোষজনক আয় করছেন এবং তাঁর দুই সন্তান নিয়মিত বিদ্যালয়ে যাচ্ছে। স্বচ্ছ যাচাই-বাছাই ও সঠিক উপকরণ প্রদানের ফলে এককালীন সাহায্যের বদলে একটি পরিবার স্থায়ীভাবে স্বাবলম্বী হয়েছে।",
    imageUrl: "/images/about-community.jpg",
    beneficiaryName: "রাবেয়া খাতুন",
    beneficiaryAvatarUrl: "/images/about-community.jpg",
    assistanceAmount: 18500,
    assistanceLabel: "স্বনির্ভরতা অনুদান",
    category: "কর্মসংস্থান ও জীবিকায়ন",
    location: "রৌমারী সদর, কুড়িগ্রাম",
    completedAt: "2026-08-18",
    isFeatured: true,
    fundTitle: "যাকাত ও টেকসই স্বনির্ভরতা তহবিল",
  },
  {
    id: "story-2",
    slug: "mehedi-hasan-education-scholarship",
    title: "মেধাবী শিক্ষার্থী মেহেদী হাসানের পড়াশোনা চালিয়ে যাওয়ার নতুন আশা",
    shortDescription:
      "আর্থিক সংকটে এসএসসি পরীক্ষার প্রস্তুতি থমকে যাওয়ার উপক্রম হয়েছিল মেহেদীর। ফাউন্ডেশনের শিক্ষা বৃত্তি তহবিল থেকে বই, ফরম ফিলাপ ও মাসিক বৃত্তি নিশ্চিত করা হয়েছে।",
    fullStory:
      "চরাঞ্চলের দিনমজুর পরিবারের সন্তান মেহেদী হাসান ছোটবেলা থেকেই পড়াশোনায় অত্যন্ত মনোযোগী। কিন্তু পরিবারের উপার্জন অনিয়মিত হওয়ায় মাধ্যমিক পর্যায়ে তাঁর পড়াশোনা বন্ধ হওয়ার ঝুঁকি তৈরি হয়।\n\nরৌমারী জনকল্যাণ ওয়েলফেয়ার ফাউন্ডেশনের শিক্ষা সহায়তা টিম তাঁর পরিবারের অবস্থা সরেজমিনে যাচাই করে মেহেদীকে বার্ষিক শিক্ষা বৃত্তির আওতায় আনে। পাঠ্যবই, গাইড ও পরীক্ষার ফি সহায়তার পাশাপাশি তাঁকে নিয়মিত মেন্টরশিপ দেওয়া হচ্ছে।",
    imageUrl: "/images/about-community.jpg",
    beneficiaryName: "মেহেদী হাসান",
    beneficiaryAvatarUrl: "/images/hero-foundation.jpg",
    assistanceAmount: 12000,
    assistanceLabel: "শিক্ষা বৃত্তি সহায়তা",
    category: "শিক্ষা সহায়তা",
    location: "শৌলমারী চর, রৌমারী",
    completedAt: "2026-09-05",
    isFeatured: true,
    fundTitle: "মেধাবী ও দরিদ্র শিক্ষার্থী শিক্ষা বৃত্তি তহবিল",
  },
  {
    id: "story-3",
    slug: "char-clean-water-tubewell-installation",
    title: "চর বাঘমারায় বিশুদ্ধ পানির নলকূপ স্থাপন ও স্বাস্থ্য সুরক্ষা",
    shortDescription:
      "বর্ষায় দূষিত পানি পান করে পানিবাহিত রোগে ভুগছিলেন ৪০টিরও বেশি পরিবার। যৌথ অনুদানে উঁচু প্ল্যাটফর্মসহ গভীর নলকূপ স্থাপন করা হয়েছে।",
    fullStory:
      "নদীভাঙনকবলিত চর বাঘমারা এলাকায় নিরাপদ পানীয় জলের তীব্র সংকট ছিল। বন্যা পরবর্তী সময়ে পানিবাহিত রোগ প্রতিরোধে RJF স্বাস্থ্য ও পানি সুরক্ষা কর্মসূচির আওতায় উঁচু কংক্রিট বেসসহ একটি গভীর নলকূপ স্থাপন করা হয়।\n\nএখন আশপাশের চল্লিশটির বেশি পরিবার সারা বছর নিরাপদ ও আর্সেনিকমুক্ত পানি সংগ্রহ করতে পারছে।",
    imageUrl: "/images/story-growth-fund.jpg",
    beneficiaryName: "চর বাঘমারা গ্রামবাসী",
    beneficiaryAvatarUrl: "/images/story-growth-fund.jpg",
    assistanceAmount: 34000,
    assistanceLabel: "নলকূপ স্থাপন ব্যয়",
    category: "বিশুদ্ধ পানি ও স্বাস্থ্য",
    location: "চর বাঘমারা, রৌমারী",
    completedAt: "2026-09-24",
    isFeatured: true,
    fundTitle: "সাধারণ জনকল্যাণ ও চিকিৎসা সহায়তা তহবিল",
  },
  {
    id: "story-4",
    slug: "abdul-karim-medical-support",
    title: "জরুরি চোখের চিকিৎসা ও ছানি অপারেশনে আলো ফিরে পেলেন আব্দুল করিম",
    shortDescription:
      "দৃষ্টিশক্তি হারিয়ে কর্মক্ষমতা হারিয়েছিলেন প্রবীণ আব্দুল করিম। ফাউন্ডেশনের চিকিৎসা তহবিলের সহায়তায় সফল অপারেশনের পর তিনি পুনরায় স্বাভাবিক জীবনে ফিরেছেন।",
    fullStory:
      "বয়সজনিত ছানি রোগে দীর্ঘ দুই বছর ধরে দৃষ্টিশক্তি প্রায় হারিয়ে ফেলেছিলেন ৬৫ বছর বয়সী আব্দুল করিম। অর্থের অভাবে চিকিৎসা করাতে না পারায় পরিবারটি চরম কষ্টে দিন কাটাচ্ছিল।\n\nফাউন্ডেশনের চিকিৎসা সহায়তা তহবিলের মাধ্যমে রংপুরে বিশেষজ্ঞ চক্ষু হাসপাতালে তাঁর অপারেশন, ওষুধ ও যাতায়াতের সম্পূর্ণ ব্যবস্থা করা হয়। বর্তমানে তিনি সম্পূর্ণ সুস্থ হয়ে স্বাভাবিক কাজকর্ম করতে পারছেন।",
    imageUrl: "/images/hero-foundation.jpg",
    beneficiaryName: "আব্দুল করিম",
    beneficiaryAvatarUrl: "/images/hero-foundation.jpg",
    assistanceAmount: 15000,
    assistanceLabel: "চিকিৎসা সহায়তা",
    category: "স্বাস্থ্য ও চিকিৎসা",
    location: "দাঁতভাঙ্গা, রৌমারী",
    completedAt: "2026-10-12",
    isFeatured: true,
    fundTitle: "সাধারণ জনকল্যাণ ও চিকিৎসা সহায়তা তহবিল",
  },
];

export const SHOWCASE_ACTIVITIES: Activity[] = [
  {
    id: "act-1",
    slug: "green-roumari-tree-plantation-and-livelihood",
    title: "সবুজ রৌমারী বৃক্ষরোপণ ও কৃষি জীবিকায়ন কর্মসূচি",
    shortDescription:
      "জলবায়ু সহনশীলতা বৃদ্ধি ও দরিদ্র পরিবারের পুষ্টি নিশ্চিতে ফলদ, বনজ ও ঔষধি চারা বিতরণ এবং বসতভিটায় সবজি চাষ সহায়তা।",
    description:
      "নদীভাঙন ও জলবায়ু পরিবর্তনের ঝুঁকি মোকাবেলায় রৌমারীর বিভিন্ন শিক্ষা প্রতিষ্ঠান, রাস্তার ধারে এবং উপকারভোগী পরিবারগুলোর আঙিনায় ফলদ ও বনজ বৃক্ষের চারা রোপণ করা হচ্ছে। পাশাপাশি গ্রামীণ নারীদের বসতভিটায় মৌসুমি সবজি চাষের জন্য উন্নতমানের বীজ ও প্রাথমিক প্রশিক্ষণ প্রদান করা হয়।\n\nএই কার্যক্রমের মাধ্যমে পরিবেশ সুরক্ষার পাশাপাশি পরিবারগুলোর দৈনন্দিন পুষ্টি চাহিদা পূরণ ও অতিরিক্ত সবজি বিক্রির মাধ্যমে আয়ের সুযোগ তৈরি হচ্ছে।",
    coverImageUrl: "/images/about-community.jpg",
    status: "ongoing",
    category: "পরিবেশ ও জীবিকায়ন",
    location: "রৌমারী উপজেলা, কুড়িগ্রাম",
    startDate: "2026-07-01",
    beneficiaryCount: 450,
    fundId: "fund-zakat-livelihood",
  },
  {
    id: "act-2",
    slug: "roumari-student-scholarship-program-2026",
    title: "সুবিধাবঞ্চিত শিক্ষার্থী শিক্ষা বৃত্তি ও উপকরণ বিতরণ",
    shortDescription:
      "রৌমারীর প্রত্যন্ত চরাঞ্চলের বিদ্যালয়গামী ও কলেজ শিক্ষার্থীদের মাঝে পাঠ্যবই, স্কুল ব্যাগ ও মাসিক শিক্ষা সহায়তা প্রদান।",
    description:
      "শিক্ষাই দারিদ্র্য বিমোচনের সবচেয়ে টেকসই মাধ্যম। চলমান এই কার্যক্রমের আওতায় প্রাথমিক থেকে উচ্চমাধ্যমিক পর্যায়ের দরিদ্র ও এতিম শিক্ষার্থীদের মাঝে সম্পূর্ণ বিনামূল্যে খাতা, কলম, ব্যাগ, স্কুল ইউনিফর্ম এবং মাসিক উপবৃত্তি প্রদান করা হচ্ছে।\n\nপ্রতি তিন মাস অন্তর শিক্ষার্থীদের উপস্থিতি ও পড়াশোনার অগ্রগতি মূল্যায়ন করে এই সহায়তা অব্যাহত রাখা হয়।",
    coverImageUrl: "/images/about-community.jpg",
    status: "ongoing",
    category: "শিক্ষা",
    location: "রৌমারী ও রাজিবপুর চর এলাকা",
    startDate: "2026-06-15",
    beneficiaryCount: 320,
    fundId: "fund-education",
  },
  {
    id: "act-3",
    slug: "winter-blanket-and-emergency-medical-camp",
    title: "শীতবস্ত্র বিতরণ ও ভ্রাম্যমাণ প্রাথমিক স্বাস্থ্য ক্যাম্প",
    shortDescription:
      "শীতের প্রকোপ থেকে প্রবীণ ও শিশুদের সুরক্ষায় কম্বল বিতরণ এবং দুর্গম চরে বিনামূল্যে চিকিৎসকের পরামর্শ ও ওষুধ সরবরাহ।",
    description:
      "উত্তরাঞ্চলের তীব্র শীতে ব্রহ্মপুত্রের চরাঞ্চলের মানুষের কষ্ট লাঘবে প্রতি বছর শীতবস্ত্র বিতরণ ও ফ্রি মেডিকেল ক্যাম্প আয়োজন করা হয়। অভিজ্ঞ চিকিৎসকদের মাধ্যমে রক্তচাপ, ডায়াবেটিস পরীক্ষা এবং প্রয়োজনীয় ওষুধ বিনামূল্যে প্রদান করা হয়।",
    coverImageUrl: "/images/hero-foundation.jpg",
    status: "ongoing",
    category: "ত্রাণ ও স্বাস্থ্য",
    location: "যাদুরচর ও বন্দবেড় ইউনিয়ন",
    startDate: "2026-11-10",
    beneficiaryCount: 600,
    fundId: "fund-disaster-relief",
  },
];

export const SHOWCASE_ADVISORS: Advisor[] = [
  {
    id: "adv-1",
    slug: "prof-dr-mahmudul-hasan",
    fullName: "অধ্যাপক ড. মাহমুদুল হাসান",
    designation: "প্রধান উপদেষ্টা ও শিক্ষাবিদ",
    shortBio:
      "উত্তরাঞ্চলের গ্রামীণ শিক্ষা ও মানবসম্পদ উন্নয়নে দীর্ঘ ২৫ বছরের অভিজ্ঞতাসম্পন্ন শিক্ষাবিদ ও সমাজগবেষক।",
    fullBio:
      "অধ্যাপক ড. মাহমুদুল হাসান দীর্ঘ দুই দশকের বেশি সময় ধরে উচ্চশিক্ষা ও গ্রামীণ শিক্ষার মানোন্নয়নে কাজ করছেন। তিনি রৌমারী জনকল্যাণ ওয়েলফেয়ার ফাউন্ডেশনের শিক্ষা বৃত্তি নীতিমালা প্রণয়ন ও স্বচ্ছ উপকারভোগী নির্বাচন প্রক্রিয়ায় প্রধান উপদেষ্টা হিসেবে দিকনির্দেশনা দিয়ে আসছেন।",
    profileImageUrl: "/images/hero-foundation.jpg",
    organization: "রৌমারী শিক্ষা ও উন্নয়ন পরিষদ",
    expertise: ["শিক্ষা নীতি", "যুব নেতৃত্ব", "স্বচ্ছতা ও সুশাসন"],
    isFeatured: true,
  },
  {
    id: "adv-2",
    slug: "dr-nasreen-sultana",
    fullName: "ডা. নাসরিন সুলতানা",
    designation: "স্বাস্থ্য ও পুষ্টি বিষয়ক উপদেষ্টা",
    shortBio:
      "জনস্বাস্থ্য বিশেষজ্ঞ এবং চরাঞ্চলের মা ও শিশু স্বাস্থ্য সুরক্ষা কার্যক্রমের অন্যতম পথপ্রদর্শক।",
    fullBio:
      "ডা. নাসরিন সুলতানা দেশের বিভিন্ন প্রান্তিক অঞ্চলে জনস্বাস্থ্য ও মাতৃস্বাস্থ্য সচেতনতা নিয়ে কাজ করেছেন। ফাউন্ডেশনের ভ্রাম্যমাণ মেডিকেল ক্যাম্প ও বিশুদ্ধ পানি প্রকল্পে তিনি চিকিৎসা-পরামর্শ দিয়ে থাকেন।",
    profileImageUrl: "/images/about-community.jpg",
    organization: "কমিউনিটি হেলথ ইনিশিয়েটিভ",
    expertise: ["জনস্বাস্থ্য", "মা ও শিশু সুরক্ষা", "মেডিকেল ক্যাম্প"],
    isFeatured: true,
  },
  {
    id: "adv-3",
    slug: "advocate-tariqul-islam",
    fullName: "অ্যাডভোকেট তারিকুল ইসলাম",
    designation: "আইনি ও প্রাতিষ্ঠানিক স্বচ্ছতা উপদেষ্টা",
    shortBio:
      "অলাভজনক সংস্থার নিবন্ধন, আর্থিক অডিট নীতিমালা ও দাতা-স্বচ্ছতা নিশ্চিতকরণে পরামর্শক।",
    fullBio:
      "অ্যাডভোকেট তারিকুল ইসলাম সামাজিক ও দাতব্য প্রতিষ্ঠানগুলোর আইনি কাঠামো, দাতা আস্থা এবং বার্ষিক হিসাব নিরীক্ষা মানদণ্ড নিশ্চিতকরণে বিশেষজ্ঞ। তিনি ফাউন্ডেশনের পরিচালনা পর্ষদকে আইনি ও কমপ্লায়েন্স বিষয়ে পরামর্শ প্রদান করেন।",
    profileImageUrl: "/images/hero-foundation.jpg",
    organization: "বাংলাদেশ সামাজিক আইন সহায়তা ফোরাম",
    expertise: ["আইনি কমপ্লায়েন্স", "আর্থিক স্বচ্ছতা", "অলাভজনক প্রশাসন"],
    isFeatured: true,
  },
  {
    id: "adv-4",
    slug: "engr-kamrul-alam",
    fullName: "প্রকৌশলী কামরুল আলম",
    designation: "দুর্যোগ ব্যবস্থাপনা ও অবকাঠামো উপদেষ্টা",
    shortBio:
      "নদীভাঙন, বন্যা সহনশীল আশ্রয় ও নিরাপদ নলকূপ স্থাপন প্রকল্পের কারিগরি উপদেষ্টা।",
    fullBio:
      "প্রকৌশলী কামরুল আলম ব্রহ্মপুত্র অববাহিকার বন্যা সহনশীল অবকাঠামো ও নিরাপদ পানি সরবরাহ ব্যবস্থাপনায় অভিজ্ঞ। ফাউন্ডেশনের নলকূপ ও দুর্যোগ প্রস্তুতি কার্যক্রমে তিনি কারিগরি সহায়তা দেন।",
    profileImageUrl: "/images/story-growth-fund.jpg",
    organization: "রিভারাইন রেজিলিয়েন্স নেটওয়ার্ক",
    expertise: ["দুর্যোগ ব্যবস্থাপনা", "নিরাপদ পানি", "গ্রামীণ অবকাঠামো"],
    isFeatured: true,
  },
];

export const SHOWCASE_PARTNERS: PartnerOrganization[] = [
  {
    id: "partner-1",
    name: "রৌমারী শিক্ষা সহায়তা ফোরাম",
    description: "স্থানীয় মাধ্যমিক ও প্রাথমিক বিদ্যালয় সমন্বয় সহযোগী",
  },
  {
    id: "partner-2",
    name: "ব্রহ্মপুত্র চর উন্নয়ন নেটওয়ার্ক",
    description: "চরাঞ্চল দুর্যোগ ও ত্রাণ সমন্বয় সহযোগী",
  },
  {
    id: "partner-3",
    name: "কুড়িগ্রাম কমিউনিটি স্বাস্থ্য সেবা",
    description: "ফ্রি মেডিকেল ক্যাম্প ও চক্ষু চিকিৎসা সহযোগী",
  },
  {
    id: "partner-4",
    name: "উত্তরাঞ্চল যুব স্বেচ্ছাসেবী সংঘ",
    description: "মাঠ পর্যায়ে স্বেচ্ছাসেবী ও ত্রাণ বিতরণ সহযোগী",
  },
];

export const SHOWCASE_PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: "pm-bkash",
    code: "bkash",
    name: "bKash",
    displayNameBn: "বিকাশ (bKash)",
    accountNumber: "01700-000001",
    accountHolder: "রৌমারী জনকল্যাণ ওয়েলফেয়ার ফাউন্ডেশন",
    accountType: "মার্চেন্ট / পার্সোনাল পেমেন্ট",
    instructions: [
      "আপনার বিকাশ অ্যাপ খুলুন অথবা *247# ডায়াল করুন।",
      "‘Send Money’ বা ‘Payment’ অপশন নির্বাচন করে উপরের নম্বরটি দিন।",
      "আপনার নির্ধারিত অনুদানের পরিমাণ লিখুন এবং রেফারেন্সে আপনার মোবাইল নম্বর দিন।",
      "লেনদেন সম্পন্ন হওয়ার পর প্রাপ্ত Transaction ID (TrxID) নিচের ফর্মে জমা দিন।",
    ],
    isActive: true,
  },
  {
    id: "pm-nagad",
    code: "nagad",
    name: "Nagad",
    displayNameBn: "নগদ (Nagad)",
    accountNumber: "01700-000002",
    accountHolder: "রৌমারী জনকল্যাণ ওয়েলফেয়ার ফাউন্ডেশন",
    accountType: "নগদ অ্যাকাউন্ট",
    instructions: [
      "আপনার নগদ অ্যাপ ওপেন করে ‘Send Money’ অপশনে যান।",
      "প্রাপক নম্বরে প্রদর্শিত নগদ নম্বরটি সঠিকভাবে প্রবেশ করান।",
      "অনুদানের পরিমাণ লিখে পিন দিয়ে লেনদেন সম্পন্ন করুন।",
      "এসএমএস বা অ্যাপ থেকে পাওয়া TrxID সংরক্ষণ করে নিচের ফর্মে জমা দিন।",
    ],
    isActive: true,
  },
  {
    id: "pm-rocket",
    code: "rocket",
    name: "Rocket",
    displayNameBn: "রকেট (Rocket)",
    accountNumber: "01700-000003-8",
    accountHolder: "রৌমারী জনকল্যাণ ওয়েলফেয়ার ফাউন্ডেশন",
    accountType: "রকেট (DBBL)",
    instructions: [
      "রকেট অ্যাপ অথবা *322# ডায়াল করে ‘Send Money’ নির্বাচন করুন।",
      "ডাচ-বাংলা রকেট অ্যাকাউন্ট নম্বরটি (চেক ডিজিটসহ) দিন।",
      "অনুদানের টাকা পাঠানোর পর পাওয়া Transaction ID নিচের ফর্মে উল্লেখ করুন।",
    ],
    isActive: true,
  },
  {
    id: "pm-bank",
    code: "bank_transfer",
    name: "Bank Transfer",
    displayNameBn: "ব্যাংক ট্রান্সফার (Bank Transfer)",
    accountNumber: "2050 1234 5678 90123",
    accountHolder: "Roumari Janakalyan Welfare Foundation",
    accountType: "চলতি হিসাব (Current Account)",
    bankName: "ইসলামী ব্যাংক বাংলাদেশ পিএলসি",
    branchName: "রৌমারী শাখা, কুড়িগ্রাম",
    routingNumber: "125491234",
    instructions: [
      "যেকোনো ব্যাংক অ্যাপ, BEFTN, NPSB অথবা সরাসরি শাখায় গিয়ে অ্যাকাউন্টে টাকা পাঠান।",
      "রেফারেন্সে আপনার নাম বা মোবাইল নম্বর উল্লেখ করুন।",
      "ট্রান্সফার সম্পন্ন হলে রেফারেন্স/ট্রানজেকশন নম্বর এবং প্রেরক অ্যাকাউন্ট নম্বর নিচের ফর্মে দিন।",
    ],
    isActive: true,
  },
];
