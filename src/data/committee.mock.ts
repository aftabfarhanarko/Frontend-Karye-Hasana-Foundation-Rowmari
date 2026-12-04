/**
 * Leadership directory mock entries for KJFR homepage & committee page.
 * Note: Founder profile reflects existing site hero data; other profiles are fictional
 * sample placeholders with neutral portraits until official committee records are supplied.
 */

export interface EditorialCommitteeMemberMock {
  id: string;
  fullName: string;
  role: string;
  department: string;
  shortBio: string;
  fullBio: string;
  tenure: string;
  portraitUrl: string;
  monogram: string;
  isFeaturedFounder?: boolean;
  isPlaceholderPortrait?: boolean;
}

export const DEMO_COMMITTEE_HEADER = {
  eyebrow: "OUR LEADERSHIP",
  title: "কার্যনির্বাহী কমিটি",
  subtitle:
    "ফাউন্ডেশনের নীতিমালা প্রণয়ন, আর্থিক স্বচ্ছতা ও মাঠ পর্যায়ের কার্যক্রম পরিচালনায় দায়িত্বশীল নেতৃত্ব।",
  viewAllLabel: "সম্পূর্ণ কমিটি দেখুন",
  viewAllHref: "/committee",
} as const;

export const DEMO_EXECUTIVE_COMMITTEE: EditorialCommitteeMemberMock[] = [
  {
    id: "com-founder",
    fullName: "জনাব, মোঃ শাহ আলম",
    role: "প্রতিষ্ঠাতা ও চেয়ারম্যান",
    department: "কর্জে হাসানা ফাউন্ডেশন রৌমারী",
    shortBio:
      "আল্লাহর সন্তুষ্টি অর্জন, মানবিক মূল্যবোধ প্রতিষ্ঠা এবং পারস্পরিক সহযোগিতার মনোভাব নিয়ে ফাউন্ডেশনের সার্বিক নেতৃত্ব প্রদান করছেন।",
    fullBio:
      "আল্লাহর সন্তুষ্টি অর্জন, মানবিক মূল্যবোধ প্রতিষ্ঠা এবং পারস্পরিক সহযোগিতার মনোভাব নিয়ে কর্জে হাসানা ফাউন্ডেশন রৌমারীর প্রতিষ্ঠা ও সার্বিক দিকনির্দেশনা প্রদান করছেন। সুদমুক্ত কর্জে হাসানা ও স্বচ্ছ সামাজিক উন্নয়নে তিনি নিরলসভাবে কাজ করে যাচ্ছেন।",
    tenure: "প্রতিষ্ঠাকাল থেকে চলমান",
    portraitUrl: "/images/founder-portrait.jpg",
    monogram: "শাআ",
    isFeaturedFounder: true,
    isPlaceholderPortrait: false,
  },
  {
    id: "com-sample-vp",
    fullName: "জনাব মাও. মো. আনোয়ার হোসেন (নমুনা)",
    role: "সহ-সভাপতি",
    department: "নীতিমালা ও সামাজিক সমন্বয়",
    shortBio:
      "রৌমারী ও চরাঞ্চলের সামাজিক শৃঙ্খলা, উপকারভোগী পরিবার যাচাই এবং শিক্ষামূলক উদ্যোগ সমন্বয়ে ভূমিকা পালন করেন।",
    fullBio:
      "এটি একটি প্রদর্শনী প্রোফাইল। ফাউন্ডেশনের নীতিগত সিদ্ধান্ত পর্যালোচনা, স্থানীয় সুধীজনের সাথে সমন্বয় এবং কর্জে হাসানা ও বৃত্তি কার্যক্রমে সহ-সভাপতির দায়িত্ব প্রতিফলিত হয়েছে।",
    tenure: "নমুনা মেয়াদ: ২০২৫–২০২৭",
    portraitUrl: "/images/avatar-placeholder.svg",
    monogram: "আহ",
    isPlaceholderPortrait: true,
  },
  {
    id: "com-sample-1",
    fullName: "জনাব কে. এম. জহিরুল ইসলাম (নমুনা)",
    role: "সাধারণ সম্পাদক",
    department: "প্রশাসন ও প্রকল্প সমন্বয়",
    shortBio:
      "মাঠ পর্যায়ে উপকারভোগী যাচাই, স্বেচ্ছাসেবক সমন্বয় এবং প্রকল্পগুলোর স্বচ্ছ বাস্তবায়ন তদারকির দায়িত্বে নিয়োজিত।",
    fullBio:
      "এটি একটি প্রদর্শনী প্রোফাইল। মাঠ পর্যায়ের কার্যক্রম সমন্বয়, আবেদন যাচাই ও ত্রাণ বিতরণ প্রক্রিয়ার সুশৃঙ্খল ব্যবস্থাপনায় সাধারণ সম্পাদকের দায়িত্ব প্রতিফলিত হয়েছে।",
    tenure: "নমুনা মেয়াদ: ২০২৫–২০২৭",
    portraitUrl: "/images/avatar-placeholder.svg",
    monogram: "জই",
    isPlaceholderPortrait: true,
  },
  {
    id: "com-sample-2",
    fullName: "জনাব এস. এম. রাশিদুল করিম (নমুনা)",
    role: "কোষাধ্যক্ষ",
    department: "অর্থ ও হিসাব নিরীক্ষা",
    shortBio:
      "সকল অনুদান গ্রহণ, ব্যাংক ও মোবাইল ব্যাংকিং লেনদেন যাচাই এবং মাসিক আর্থিক স্বচ্ছতা প্রতিবেদন প্রণয়ন করেন।",
    fullBio:
      "এটি একটি প্রদর্শনী প্রোফাইল। ফাউন্ডেশনের প্রতিটি তহবিলের আয়-ব্যয় ভাউচার সংরক্ষণ এবং নিয়মিত আর্থিক প্রতিবেদন প্রকাশে কোষাধ্যক্ষের ভূমিকা নির্দেশ করে।",
    tenure: "নমুনা মেয়াদ: ২০২৫–২০২৭",
    portraitUrl: "/images/avatar-placeholder.svg",
    monogram: "রক",
    isPlaceholderPortrait: true,
  },
];
