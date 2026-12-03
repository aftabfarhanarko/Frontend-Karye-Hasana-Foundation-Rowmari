import type {
  Activity,
  ActivityGalleryItem,
  Advisor,
  BeneficiaryStory,
  CommitteeMember,
  CommunityTestimonial,
  DonationFund,
  DonorContributor,
  FinancialAuditSummary,
  FinancialLedgerItem,
  FundraisingCampaign,
  HeroContent,
  ImpactStatisticsResponse,
  NewsUpdateItem,
  NoticeItem,
  PartnerOrganization,
  PaymentMethod,
} from "@/types/api";

export const SHOWCASE_HERO: HeroContent = {
  id: "hero-primary",
  headline: "কর্জে হাসানা ফাউন্ডেশন রৌমারী",
  description:
    "আল্লাহর সন্তুষ্টি অর্জন, মানবিক মূল্যবোধ প্রতিষ্ঠা এবং পারস্পরিক সহযোগিতার মনোভাব নিয়ে কর্জে হাসানা ফাউন্ডেশন রৌমারীর পথচলা।",
  imageUrl: "/images/founder-portrait.jpg",
  imageAlt: "জনাব, মোঃ শাহ আলম — প্রতিষ্ঠাতা ও চেয়ারম্যান, কর্জে হাসানা ফাউন্ডেশন রৌমারী",
  founderName: "জনাব, মোঃ শাহ আলম",
  founderTitle: "প্রতিষ্ঠাতা ও চেয়ারম্যান",
  founderOrganization: "কর্জে হাসানা ফাউন্ডেশন রৌমারী",
  primaryCta: {
    label: "আরও জানুন",
    href: "/about",
  },
  secondaryCta: null,
};

export const SHOWCASE_DONATION_FUNDS: DonationFund[] = [
  {
    id: "fund-karye-hasana",
    slug: "karye-hasana-interest-free-fund",
    title: "কর্জে হাসানা (সুদমুক্ত ক্ষুদ্র ব্যবসা ও স্বনির্ভরতা) তহবিল",
    shortDescription:
      "অসহায় ও পরিশ্রমী পরিবারকে সুদমুক্ত পুঁজি ও ক্ষুদ্র কর্মসংস্থানের উপকরণ সহায়তা।",
    description:
      "দারিদ্র্য বিমোচনে সুদের বোঝা ছাড়াই স্বল্প পুঁজির ব্যবসা ও কৃষি উদ্যোগে সহায়তা প্রদানের জন্য কর্জে হাসানা ফাউন্ডেশন রৌমারীর প্রধান তহবিল।",
    imageUrl: "/images/story-growth-fund.jpg",
    minAmount: 500,
    suggestedAmounts: [1000, 2500, 5000, 10000],
    isActive: true,
    isPublished: true,
    isDonationEnabled: true,
    displayOrder: 1,
  },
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

export const SHOWCASE_CAMPAIGNS: FundraisingCampaign[] = [
  {
    id: "camp-1",
    slug: "karye-hasana-self-reliance-drive-2026",
    title: "১০০ পরিবারকে সুদমুক্ত কর্জে হাসানা ও কর্মসংস্থান সহায়তা",
    category: "স্বনির্ভরতা ক্যাম্পেইন",
    summary:
      "রৌমারীর নদীভাঙনে ক্ষতিগ্রস্ত ১০০টি পরিবারকে সুদমুক্ত পুঁজি, সেলাই মেশিন ও ক্ষুদ্র ব্যবসার উপকরণ প্রদানের বিশেষ উদ্যোগ।",
    imageUrl: "/images/story-growth-fund.jpg",
    targetAmount: 1000000,
    raisedAmount: 745000,
    supporterCount: 312,
    fundId: "fund-karye-hasana",
    deadlineLabel: "চলমান ক্যাম্পেইন",
  },
  {
    id: "camp-2",
    slug: "winter-blanket-and-medical-drive",
    title: "চরাঞ্চলের ১,০০০ পরিবারের জন্য শীতবস্ত্র ও চিকিৎসা ক্যাম্প",
    category: "জরুরি ত্রাণ",
    summary:
      "ব্রহ্মপুত্রের দুর্গম চর এলাকায় প্রবীণ, নারী ও শিশুদের মাঝে কম্বল বিতরণ এবং বিনামূল্যে প্রাথমিক স্বাস্থ্যসেবা ক্যাম্পেইন।",
    imageUrl: "/images/hero-foundation.jpg",
    targetAmount: 500000,
    raisedAmount: 385000,
    supporterCount: 194,
    fundId: "fund-disaster-relief",
    deadlineLabel: "শীঘ্রই বিতরণ",
  },
  {
    id: "camp-3",
    slug: "char-student-scholarship-fund-2026",
    title: "সুবিধাবঞ্চিত ২৫০ শিক্ষার্থীর বার্ষিক শিক্ষা উপকরণ ও বৃত্তি",
    category: "শিক্ষা সহায়তা",
    summary:
      "প্রাথমিক ও মাধ্যমিক পর্যায়ের এতিম ও অসচ্ছল শিক্ষার্থীদের সারা বছরের বই, খাতা, ব্যাগ ও পরীক্ষার ফি নিশ্চিতকরণ।",
    imageUrl: "/images/about-community.jpg",
    targetAmount: 450000,
    raisedAmount: 360000,
    supporterCount: 168,
    fundId: "fund-education",
    deadlineLabel: "চলমান ক্যাম্পেইন",
  },
];

export const SHOWCASE_GALLERY: ActivityGalleryItem[] = [
  {
    id: "gal-1",
    title: "শিক্ষা উপকরণ ও বৃত্তি প্রদান",
    caption: "চরাঞ্চলের বিদ্যালয়ে শিক্ষার্থীদের মাঝে পাঠ্যবই ও শিক্ষা সামগ্রী বিতরণ",
    location: "শৌলমারী, রৌমারী",
    imageUrl: "/images/about-community.jpg",
    category: "শিক্ষা",
  },
  {
    id: "gal-2",
    title: "সুদমুক্ত কর্জে হাসানা ও সঞ্চয় সচেতনতা",
    caption: "ক্ষুদ্র উদ্যোক্তা পরিবারের স্বনির্ভরতা ও টেকসই আয় বৃদ্ধিতে সহায়তা",
    location: "রৌমারী সদর",
    imageUrl: "/images/story-growth-fund.jpg",
    category: "কর্জে হাসানা",
  },
  {
    id: "gal-3",
    title: "মাঠ পর্যায়ে স্বেচ্ছাসেবী সমন্বয়",
    caption: "উপকারভোগী যাচাই ও ত্রাণ সামগ্রী পৌঁছে দেওয়ার মাঠ পর্যায়ের কার্যক্রম",
    location: "যাদুরচর, রৌমারী",
    imageUrl: "/images/hero-foundation.jpg",
    category: "স্বেচ্ছাসেবা",
  },
  {
    id: "gal-4",
    title: "চরাঞ্চলে নিরাপদ পানির নলকূপ স্থাপন",
    caption: "বন্যা-পরবর্তী পানিবাহিত রোগ প্রতিরোধে ৪০ পরিবারের জন্য গভীর নলকূপ স্থাপন",
    location: "চর বাঘমারা, রৌমারী",
    imageUrl: "/images/about-community.jpg",
    category: "ত্রাণ ও স্বাস্থ্য",
  },
  {
    id: "gal-5",
    title: "ক্ষুদ্র ব্যবসায় সুদমুক্ত পুঁজি হস্তান্তর",
    caption: "যাচাইকৃত পরিবারগুলোর হাতে সরাসরি সুদমুক্ত কর্জে হাসানা অনুমোদনপত্র ও মূলধন প্রদান",
    location: "দাঁতভাঙ্গা ইউনিয়ন",
    imageUrl: "/images/story-growth-fund.jpg",
    category: "কর্জে হাসানা",
  },
  {
    id: "gal-6",
    title: "শীতবস্ত্র ও ফ্রি মেডিকেল ক্যাম্প প্রস্তুতি",
    caption: "প্রবীণ ও শিশুদের জন্য শীতকালীন কম্বল ও প্রাথমিক স্বাস্থ্যসেবা সমন্বয় সভা",
    location: "বন্দবেড়, রৌমারী",
    imageUrl: "/images/hero-foundation.jpg",
    category: "ত্রাণ ও স্বাস্থ্য",
  },
];

export const SHOWCASE_IMPACT_STATS: ImpactStatisticsResponse = {
  title: "আমাদের কার্যক্রমে অর্জিত মানবিক প্রভাব",
  subtitle:
    "আপনার প্রতিটি অনুদান ও কর্জে হাসানা সহায়তা মাঠ পর্যায়ে যাচাইকৃত মানুষের জীবনে বাস্তব পরিবর্তন এনে দিচ্ছে।",
  ctaLabel: "বিস্তারিত দেখুন",
  ctaHref: "/beneficiary-stories",
  items: [
    {
      id: "stat-beneficiaries",
      label: "উপকারভোগী পরিবার",
      value: "১,৮৫০+",
      icon: "users",
      description: "সরাসরি সহায়তা ও কর্জে হাসানাপ্রাপ্ত পরিবার",
    },
    {
      id: "stat-projects",
      label: "সম্পন্ন প্রকল্প",
      value: "৪২+",
      icon: "folder-check",
      description: "রৌমারী ও চর অঞ্চলে বাস্তবায়িত কল্যাণমূলক প্রকল্প",
    },
    {
      id: "stat-volunteers",
      label: "সক্রিয় স্বেচ্ছাসেবক",
      value: "৯৫+",
      icon: "heart-handshake",
      description: "মাঠ পর্যায়ে যাচাই ও বিতরণে নিযুক্ত স্বেচ্ছাসেবী",
    },
    {
      id: "stat-donations",
      label: "মোট সহায়তা তহবিল",
      value: "৳ ২৫ লক্ষ+",
      icon: "graduation-cap",
      description: "স্বচ্ছ হিসাবায়নে বিতরণকৃত মানবিক অনুদান",
    },
  ],
};

export const SHOWCASE_BENEFICIARY_STORIES: BeneficiaryStory[] = [
  {
    id: "story-1",
    slug: "rohmot-ali-self-reliance-livestock",
    title: "সুদমুক্ত কর্জে হাসানা ও সেলাই মেশিনে স্বনির্ভর রাবেয়া খাতুন",
    shortDescription:
      "স্বামী হারানোর পর দুই সন্তান নিয়ে চরম অনিশ্চয়তায় ছিলেন রাবেয়া খাতুন। ফাউন্ডেশনের স্বনির্ভরতা তহবিল থেকে সহায়তা পেয়ে তিনি এখন নিয়মিত উপার্জন করছেন।",
    fullStory:
      "রৌমারী সদর ইউনিয়নের বাসিন্দা রাবেয়া খাতুন বন্যায় ঘরবাড়ি ও আয়ের একমাত্র পথ হারিয়ে বিপাকে পড়েন। স্থানীয় স্বেচ্ছাসেবকদের যাচাই শেষে তাঁকে কর্জে হাসানা ফাউন্ডেশন রৌমারীর স্বনির্ভরতা তহবিল থেকে একটি আধুনিক সেলাই মেশিন এবং প্রাথমিক কাপড়ের পুঁজি প্রদান করা হয়।\n\nবর্তমানে তিনি নিজ বাড়িতে বসেই প্রতিবেশীদের পোশাক সেলাই করে মাসে সন্তোষজনক আয় করছেন এবং তাঁর দুই সন্তান নিয়মিত বিদ্যালয়ে যাচ্ছে।",
    imageUrl: "/images/about-community.jpg",
    beneficiaryName: "রাবেয়া খাতুন",
    beneficiaryAvatarUrl: "/images/about-community.jpg",
    assistanceAmount: 18500,
    assistanceLabel: "স্বনির্ভরতা সহায়তা",
    category: "কর্জে হাসানা ও জীবিকায়ন",
    location: "রৌমারী সদর, কুড়িগ্রাম",
    completedAt: "2026-08-18",
    isFeatured: true,
    fundTitle: "কর্জে হাসানা (সুদমুক্ত ক্ষুদ্র ব্যবসা ও স্বনির্ভরতা) তহবিল",
  },
  {
    id: "story-2",
    slug: "mehedi-hasan-education-scholarship",
    title: "মেধাবী শিক্ষার্থী মেহেদী হাসানের পড়াশোনা চালিয়ে যাওয়ার নতুন আশা",
    shortDescription:
      "আর্থিক সংকটে এসএসসি পরীক্ষার প্রস্তুতি থমকে যাওয়ার উপক্রম হয়েছিল মেহেদীর। ফাউন্ডেশনের শিক্ষা বৃত্তি তহবিল থেকে বই ও মাসিক বৃত্তি নিশ্চিত করা হয়েছে।",
    fullStory:
      "চরাঞ্চলের দিনমজুর পরিবারের সন্তান মেহেদী হাসান ছোটবেলা থেকেই পড়াশোনায় অত্যন্ত মনোযোগী। কিন্তু পরিবারের উপার্জন অনিয়মিত হওয়ায় মাধ্যমিক পর্যায়ে তাঁর পড়াশোনা বন্ধ হওয়ার ঝুঁকি তৈরি হয়।\n\nকর্জে হাসানা ফাউন্ডেশন রৌমারীর শিক্ষা সহায়তা টিম সরেজমিনে যাচাই করে মেহেদীকে বার্ষিক শিক্ষা বৃত্তির আওতায় আনে।",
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
      "নদীভাঙনকবলিত চর বাঘমারা এলাকায় নিরাপদ পানীয় জলের তীব্র সংকট ছিল। বন্যা পরবর্তী সময়ে পানিবাহিত রোগ প্রতিরোধে কর্জে হাসানা ফাউন্ডেশন রৌমারীর স্বাস্থ্য ও পানি সুরক্ষা কর্মসূচির আওতায় উঁচু কংক্রিট বেসসহ একটি গভীর নলকূপ স্থাপন করা হয়।",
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
      "দৃষ্টিশক্তি হারিয়ে কর্মক্ষমতা হারিয়েছিলেন প্রবীণ আব্দুল করিম। ফাউন্ডেশনের চিকিৎসা তহবিলের সহায়তায় সফল অপারেশনের পর তিনি সুস্থ হয়ে ফিরেছেন।",
    fullStory:
      "বয়সজনিত ছানি রোগে দীর্ঘ দুই বছর ধরে দৃষ্টিশক্তি প্রায় হারিয়ে ফেলেছিলেন ৬৫ বছর বয়সী আব্দুল করিম। ফাউন্ডেশনের চিকিৎসা সহায়তা তহবিলের মাধ্যমে রংপুরে বিশেষজ্ঞ চক্ষু হাসপাতালে তাঁর অপারেশন ও ওষুধের ব্যবস্থা করা হয়।",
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
    title: "কর্জে হাসানা স্বনির্ভরতা ও কৃষি জীবিকায়ন কর্মসূচি",
    shortDescription:
      "সুদমুক্ত মূলধন সহায়তা, ফলদ ও বনজ বৃক্ষরোপণ এবং বসতভিটায় সবজি চাষের মাধ্যমে দরিদ্র পরিবারের স্থায়ী আয় বৃদ্ধি।",
    description:
      "নদীভাঙন ও দারিদ্র্য মোকাবেলায় রৌমারীর বিভিন্ন ইউনিয়নে অসহায় পরিবারগুলোকে সুদমুক্ত কর্জে হাসানা পুঁজি ও কৃষি উপকরণ সহায়তা দেওয়া হচ্ছে। পাশাপাশি গ্রামীণ নারীদের বসতভিটায় মৌসুমি সবজি চাষের বীজ ও পরামর্শ প্রদান করা হয়।",
    coverImageUrl: "/images/story-growth-fund.jpg",
    status: "ongoing",
    category: "কর্জে হাসানা ও জীবিকায়ন",
    location: "রৌমারী উপজেলা, কুড়িগ্রাম",
    startDate: "2026-07-01",
    beneficiaryCount: 450,
    fundId: "fund-karye-hasana",
  },
  {
    id: "act-2",
    slug: "roumari-student-scholarship-program-2026",
    title: "সুবিধাবঞ্চিত শিক্ষার্থী শিক্ষা বৃত্তি ও উপকরণ বিতরণ",
    shortDescription:
      "রৌমারীর প্রত্যন্ত চরাঞ্চলের বিদ্যালয়গামী ও কলেজ শিক্ষার্থীদের মাঝে পাঠ্যবই, স্কুল ব্যাগ ও মাসিক শিক্ষা সহায়তা প্রদান।",
    description:
      "শিক্ষাই দারিদ্র্য বিমোচনের সবচেয়ে টেকসই মাধ্যম। চলমান এই কার্যক্রমের আওতায় প্রাথমিক থেকে উচ্চমাধ্যমিক পর্যায়ের দরিদ্র ও এতিম শিক্ষার্থীদের মাঝে সম্পূর্ণ বিনামূল্যে খাতা, কলম, ব্যাগ ও মাসিক উপবৃত্তি প্রদান করা হচ্ছে।",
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

export const SHOWCASE_DONORS: DonorContributor[] = [
  {
    id: "donor-1",
    name: "হাজী মো. আব্দুর রহমান",
    tier: "আজীবন দাতা সদস্য",
    contributionType: "কর্জে হাসানা তহবিল",
    location: "রৌমারী, কুড়িগ্রাম",
    sinceYear: "২০২২",
  },
  {
    id: "donor-2",
    name: "ডা. সাইফুল ইসলাম",
    tier: "প্রধান পৃষ্ঠপোষক",
    contributionType: "চিকিৎসা ও চক্ষু শিবির",
    location: "ঢাকা",
    sinceYear: "২০২৩",
  },
  {
    id: "donor-3",
    name: "মিসেস শামীমা আক্তার",
    tier: "নিয়মিত দাতা সদস্য",
    contributionType: "শিক্ষা বৃত্তি তহবিল",
    location: "রংপুর",
    sinceYear: "২০২৩",
  },
  {
    id: "donor-4",
    name: "ইঞ্জিনিয়ার মো. রাশেদুল হক",
    tier: "পৃষ্ঠপোষক সদস্য",
    contributionType: "নলকূপ ও ত্রাণ তহবিল",
    location: "বগুড়া",
    sinceYear: "২০২৪",
  },
];

export const SHOWCASE_COMMITTEE: CommitteeMember[] = [
  {
    id: "com-founder",
    fullName: "জনাব, মোঃ শাহ আলম",
    role: "প্রতিষ্ঠাতা ও চেয়ারম্যান",
    department: "কর্জে হাসানা ফাউন্ডেশন রৌমারী",
    bio: "আল্লাহর সন্তুষ্টি অর্জন, মানবিক মূল্যবোধ প্রতিষ্ঠা এবং পারস্পরিক সহযোগিতার মনোভাব নিয়ে কর্জে হাসানা ফাউন্ডেশন রৌমারীর প্রতিষ্ঠা ও সার্বিক নেতৃত্ব দিয়ে আসছেন।",
    imageUrl: "/images/founder-portrait.jpg",
    tenure: "প্রতিষ্ঠাকাল থেকে চলমান",
  },
  {
    id: "com-1",
    fullName: "মাওলানা মো. আব্দুল হাকিম",
    role: "সহ-সভাপতি",
    department: "কার্যনির্বাহী পরিষদ",
    bio: "দীর্ঘদিন ধরে রৌমারীতে সামাজিক শৃঙ্খলা, সুদমুক্ত মানবিক সহায়তা ও শিক্ষামূলক প্রতিষ্ঠানের নেতৃত্ব দিয়ে আসছেন।",
    imageUrl: "/images/hero-foundation.jpg",
    tenure: "২০২৪–২০২৭",
  },
  {
    id: "com-2",
    fullName: "মো. ফজলুল করিম",
    role: "সাধারণ সম্পাদক",
    department: "প্রশাসন ও প্রকল্প সমন্বয়",
    bio: "মাঠ পর্যায়ে উপকারভোগী যাচাই, স্বেচ্ছাসেবক সমন্বয় এবং প্রকল্পের স্বচ্ছ বাস্তবায়ন তদারকি করেন।",
    imageUrl: "/images/hero-foundation.jpg",
    tenure: "২০২৪–২০২৭",
  },
  {
    id: "com-3",
    fullName: "মো. শফিকুল ইসলাম",
    role: "কোষাধ্যক্ষ",
    department: "অর্থ ও হিসাব নিরীক্ষা",
    bio: "সকল অনুদান গ্রহণ, ব্যাংক ও মোবাইল ব্যাংকিং লেনদেন যাচাই এবং বার্ষিক আর্থিক স্বচ্ছতা নিশ্চিত করেন।",
    imageUrl: "/images/about-community.jpg",
    tenure: "২০২৪–২০২৭",
  },
  {
    id: "com-4",
    fullName: "ডা. নাসরিন সুলতানা",
    role: "স্বাস্থ্য ও সমাজকল্যাণ সম্পাদক",
    department: "চিকিৎসা ও ত্রাণ বিভাগ",
    bio: "ফ্রি মেডিকেল ক্যাম্প, চক্ষু অপারেশন সহায়তা ও চরাঞ্চলের স্বাস্থ্য সচেতনতা কার্যক্রমের দায়িত্ব পালন করেন।",
    imageUrl: "/images/about-community.jpg",
    tenure: "২০২৪–২০২৭",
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
      "অধ্যাপক ড. মাহমুদুল হাসান দীর্ঘ দুই দশকের বেশি সময় ধরে উচ্চশিক্ষা ও গ্রামীণ শিক্ষার মানোন্নয়নে কাজ করছেন। তিনি কর্জে হাসানা ফাউন্ডেশন রৌমারীর শিক্ষা বৃত্তি নীতিমালা প্রণয়ন ও স্বচ্ছ উপকারভোগী নির্বাচন প্রক্রিয়ায় প্রধান উপদেষ্টা হিসেবে দিকনির্দেশনা দিয়ে আসছেন।",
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
      "অ্যাডভোকেট তারিকুল ইসলাম সামাজিক ও দাতব্য প্রতিষ্ঠানগুলোর আইনি কাঠামো, দাতা আস্থা এবং বার্ষিক হিসাব নিরীক্ষা মানদণ্ড নিশ্চিতকরণে বিশেষজ্ঞ।",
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
      "প্রকৌশলী কামরুল আলম ব্রহ্মপুত্র অববাহিকার বন্যা সহনশীল অবকাঠামো ও নিরাপদ পানি সরবরাহ ব্যবস্থাপনায় অভিজ্ঞ।",
    profileImageUrl: "/images/story-growth-fund.jpg",
    organization: "রিভারাইন রেজিলিয়েন্স নেটওয়ার্ক",
    expertise: ["দুর্যোগ ব্যবস্থাপনা", "নিরাপদ পানি", "গ্রামীণ অবকাঠামো"],
    isFeatured: true,
  },
];

export const SHOWCASE_TESTIMONIALS: CommunityTestimonial[] = [
  {
    id: "test-1",
    quote:
      "কোনো ধরনের সুদ ছাড়াই ফাউন্ডেশন থেকে পাওয়া পুঁজি আমার ছোট দোকানটি আবার দাঁড় করাতে সাহায্য করেছে। আজ আমি সম্মানের সাথে পরিবারের ভরণপোষণ করছি।",
    authorName: "মো. রফিকুল ইসলাম",
    authorRole: "ক্ষুদ্র ব্যবসায়ী, কর্জে হাসানা উপকারভোগী",
    location: "রৌমারী সদর",
  },
  {
    id: "test-2",
    quote:
      "প্রতিটি অনুদানের পর স্বেচ্ছাসেবকরা যেভাবে যাচাই করে প্রকৃত অভাবী মানুষের হাতে সহায়তা পৌঁছে দেন, তা আমাদের মতো দাতাদের গভীর আস্থা জোগায়।",
    authorName: "হাজী মো. আব্দুর রহমান",
    authorRole: "আজীবন দাতা সদস্য",
    location: "কুড়িগ্রাম",
  },
  {
    id: "test-3",
    quote:
      "চরাঞ্চলের শিক্ষার্থীদের জন্য বই ও বৃত্তির ব্যবস্থা করায় অনেক ঝরে পড়া শিক্ষার্থী আবার নিয়মিত বিদ্যালয়ে ফিরতে পেরেছে।",
    authorName: "প্রধান শিক্ষক আতাউর রহমান",
    authorRole: "স্থানীয় শিক্ষাবিদ",
    location: "শৌলমারী, রৌমারী",
  },
];

export const SHOWCASE_NEWS: NewsUpdateItem[] = [
  {
    id: "news-1",
    title: "শীতকালীন কম্বল ও মেডিকেল ক্যাম্প ২০২৬-এর প্রস্তুতি শুরু",
    summary:
      "আসন্ন শীতে যাদুরচর, বন্দবেড় ও শৌলমারী চরাঞ্চলের ১,০০০ অসহায় পরিবারের তালিকা যাচাই কার্যক্রম চলমান রয়েছে।",
    category: "বিজ্ঞপ্তি",
    publishedAt: "2026-11-28",
    href: "/activities/winter-blanket-and-emergency-medical-camp",
  },
  {
    id: "news-2",
    title: "নতুন ৫০টি পরিবারের জন্য কর্জে হাসানা তহবিল অনুমোদন",
    summary:
      "কার্যনির্বাহী কমিটির সাম্প্রতিক সভায় ক্ষুদ্র ব্যবসা ও সেলাই কর্মসংস্থানের জন্য নতুন সুদমুক্ত সহায়তা বরাদ্দ করা হয়েছে।",
    category: "কার্যক্রম আপডেট",
    publishedAt: "2026-11-15",
    href: "/activities/green-roumari-tree-plantation-and-livelihood",
  },
  {
    id: "news-3",
    title: "২০২৬ সালের শিক্ষা বৃত্তি ও উপকরণ বিতরণ সম্পন্ন",
    summary:
      "রৌমারীর ১২টি প্রাথমিক ও মাধ্যমিক বিদ্যালয়ের সুবিধাবঞ্চিত শিক্ষার্থীদের মাঝে পাঠ্যবই ও শিক্ষা সামগ্রী বিতরণ করা হয়েছে।",
    category: "শিক্ষা",
    publishedAt: "2026-10-30",
    href: "/activities/roumari-student-scholarship-program-2026",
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
    accountHolder: "কর্জে হাসানা ফাউন্ডেশন রৌমারী",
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
    accountHolder: "কর্জে হাসানা ফাউন্ডেশন রৌমারী",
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
    accountHolder: "কর্জে হাসানা ফাউন্ডেশন রৌমারী",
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
    accountHolder: "Karye Hasana Foundation Rowmari",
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

export const SHOWCASE_FINANCIAL_SUMMARY: FinancialAuditSummary = {
  period: "জানুয়ারি ২০২৬ — নভেম্বর ২০২৬ (হালনাগাদ)",
  totalIncome: 2850000,
  totalDisbursed: 2315000,
  qardRecoveryRate: "৯৬.৪%",
  adminExpenseRatio: "২.৫%",
  closingBalance: 535000,
  auditorNote:
    "সকল আয় ও ব্যয়ের ভাউচার অভ্যন্তরীণ অর্থ ও নিরীক্ষা কমিটি কর্তৃক যাচাইকৃত এবং প্রযোজ্য ক্ষেত্রে ব্যাংক ও মোবাইল ব্যাংকিং স্টেটমেন্টের সাথে সমন্বিত।",
};

export const SHOWCASE_FINANCIAL_LEDGER: FinancialLedgerItem[] = [
  {
    id: "fin-1",
    date: "২০২৬-১১-২৫",
    type: "income",
    category: "সাদাকা ও সাধারণ অনুদান",
    title: "দাতা সদস্য ও নিয়মিত অনলাইন অনুদান সংগ্রহ (নভেম্বর)",
    amount: 345000,
    fundName: "কর্জে হাসানা তহবিল",
    reference: "AUD-2026-114",
  },
  {
    id: "fin-2",
    date: "২০২৬-১১-২০",
    type: "expense",
    category: "কর্জে হাসানা বিতরণ",
    title: "১২টি ক্ষুদ্র উদ্যোক্তা পরিবারে সুদমুক্ত পুঁজি প্রদান",
    amount: 240000,
    fundName: "কর্জে হাসানা তহবিল",
    reference: "DIS-2026-089",
  },
  {
    id: "fin-3",
    date: "২০২৬-১১-১২",
    type: "income",
    category: "কর্জে হাসানা কিস্তি ফেরত",
    title: "উপকারভোগী সদস্যদের নিয়মিত আসল অর্থ ফেরত জমা",
    amount: 168000,
    fundName: "কর্জে হাসানা আবর্তনশীল তহবিল",
    reference: "REC-2026-203",
  },
  {
    id: "fin-4",
    date: "২০২৬-১১-০৫",
    type: "expense",
    category: "শিক্ষা বৃত্তি ও উপকরণ",
    title: "চরাঞ্চলের ৪৫ জন শিক্ষার্থীকে মাসিক বৃত্তি ও বই বিতরণ",
    amount: 92000,
    fundName: "শিক্ষা সহায়তা তহবিল",
    reference: "EDU-2026-051",
  },
  {
    id: "fin-5",
    date: "২০২৬-১০-২৮",
    type: "income",
    category: "শীতকালীন ত্রাণ তহবিল",
    title: "দাতা ও পৃষ্ঠপোষকদের জরুরি শীতবস্ত্র ও চিকিৎসা অনুদান",
    amount: 290000,
    fundName: "জরুরি ত্রাণ ও চিকিৎসা তহবিল",
    reference: "REL-2026-077",
  },
  {
    id: "fin-6",
    date: "২০২৬-১০-২১",
    type: "expense",
    category: "চিকিৎসা ও নলকূপ স্থাপন",
    title: "চর বাঘমারায় ২টি গভীর নলকূপ ও ৮টি পরিবারের চিকিৎসা সহায়তা",
    amount: 145000,
    fundName: "জরুরি ত্রাণ ও চিকিৎসা তহবিল",
    reference: "MED-2026-034",
  },
  {
    id: "fin-7",
    date: "২০২৬-১০-১০",
    type: "expense",
    category: "প্রাতিষ্ঠানিক ও মাঠ সমন্বয় ব্যয়",
    title: "কার্যালয় ব্যবস্থাপনা, স্টেশনারি ও স্বেচ্ছাসেবী মাঠ পরিবহন",
    amount: 24500,
    fundName: "সাধারণ পরিচালনা তহবিল",
    reference: "ADM-2026-019",
  },
];

export const SHOWCASE_NOTICES: NoticeItem[] = [
  {
    id: "not-1",
    title: "শীতকালীন কম্বল বিতরণ ও ভ্রাম্যমাণ মেডিকেল ক্যাম্পের আবেদন/তালিকা যাচাই নোটিশ",
    summary:
      "আগামী সপ্তাহ থেকে যাদুরচর, বন্দবেড় ও শৌলমারী ইউনিয়নে শীতার্ত প্রবীণ ও শিশুদের মাঝে কম্বল এবং ফ্রি মেডিকেল ক্যাম্পের তালিকা যাচাই শুরু হবে।",
    details:
      "স্থানীয় ওয়ার্ড সমন্বয়ক ও স্বেচ্ছাসেবকদের প্রতি অনুরোধ জানানো যাচ্ছে যে আগামী ১০ তারিখের মধ্যে প্রকৃত অসহায় ও অসচ্ছল পরিবারগুলোর প্রাথমিক তালিকা কেন্দ্রীয় কার্যালয়ে জমা দিতে হবে।",
    category: "জরুরি বিজ্ঞপ্তি",
    publishedAt: "২০২৬-১১-২৯",
    isPinned: true,
    actionLabel: "জরুরি ত্রাণ তহবিলে সহযোগিতা করুন",
    actionHref: "/donate",
  },
  {
    id: "not-2",
    title: "ডিসেম্বর ২০২৬ কিস্তির কর্জে হাসানা (সুদমুক্ত ঋণ) আবেদন গ্রহণ শুরু",
    summary:
      "ক্ষুদ্র ব্যবসা, সেলাই কর্মসংস্থান, কৃষি ও জরুরি চিকিৎসা প্রয়োজনে সুদমুক্ত কর্জে হাসানার জন্য অনলাইন ও সরাসরি আবেদন গ্রহণ করা হচ্ছে।",
    details:
      "আবেদনকারীর বয়স ন্যূনতম ১৮ বছর হতে হবে এবং রৌমারী বা পার্শ্ববর্তী চর এলাকার স্থায়ী বাসিন্দা ও একজন স্থানীয় জামিনদার থাকতে হবে। কোনো ধরনের সুদ বা অতিরিক্ত সার্ভিস চার্জ প্রযোজ্য নয়।",
    category: "বৃত্তি ও ত্রাণ",
    publishedAt: "২০২৬-১১-২২",
    actionLabel: "অনলাইনে আবেদন করুন",
    actionHref: "/qard-hasana",
  },
  {
    id: "not-3",
    title: "নভেম্বর ২০২৬ মাসের সমন্বিত আয়-ব্যয়ের আর্থিক প্রতিবেদন প্রকাশ",
    summary:
      "ফাউন্ডেশনের ২০২৬ সালের হালনাগাদ আয়, কর্জে হাসানা বিতরণ, কিস্তি আদায় ও ত্রাণ ব্যয়ের স্বচ্ছ হিসাব সর্বসাধারণের জন্য উন্মুক্ত করা হয়েছে।",
    details:
      "প্রতি মাসের মতো এবারও প্রতিটি তহবিলের অনুদান ও ব্যয় অভ্যন্তরীণ নিরীক্ষা কমিটি কর্তৃক যাচাই করে ওয়েবসাইটের আর্থিক প্রতিবেদন পাতায় প্রকাশ করা হলো।",
    category: "আর্থিক স্বচ্ছতা",
    publishedAt: "২০২৬-১১-১৮",
    actionLabel: "আর্থিক প্রতিবেদন দেখুন",
    actionHref: "/financial-reports",
  },
  {
    id: "not-4",
    title: "কার্যনির্বাহী পরিষদের ত্রৈমাসিক পর্যালোচনা সভা সংক্রান্ত বিজ্ঞপ্তি",
    summary:
      "প্রতিষ্ঠাতা ও চেয়ারম্যান জনাব, মোঃ শাহ আলমের সভাপতিত্বে আগামী শুক্রবার সকাল ১০টায় ফাউন্ডেশন কার্যালয়ে ত্রৈমাসিক পর্যালোচনা সভা অনুষ্ঠিত হবে।",
    details:
      "সভায় শীতকালীন ত্রাণ পরিকল্পনা, শিক্ষা বৃত্তি নবায়ন এবং নতুন কর্জে হাসানা বরাদ্দের বিষয়ে চূড়ান্ত সিদ্ধান্ত গৃহীত হবে। সকল কার্যনির্বাহী সদস্যকে যথাসময়ে উপস্থিত থাকার অনুরোধ করা হলো।",
    category: "কার্যনির্বাহী সভা",
    publishedAt: "২০২৬-১১-১০",
    actionLabel: "কার্যনির্বাহী কমিটি দেখুন",
    actionHref: "/committee",
  },
];
