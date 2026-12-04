/**
 * Demonstration financial metrics for UI display only (no backend connection).
 * Replace with verified audited statements when publishing official accounts.
 */

export interface FinancialMetricMock {
  id: "permanent-balance" | "qard-capital" | "humanitarian-disbursed" | "disaster-relief";
  numberBadge: string;
  label: string;
  amountBdt: number;
  prefix?: string;
  supportingText: string;
  tone: "primary" | "accent";
}

export const DEMO_FINANCIAL_HEADER = {
  eyebrow: "FINANCIAL TRANSPARENCY",
  title: "সার্বিক সমন্বিত হিসাব",
  subtitle: "সার্বিক ব্যালেন্স শিট ও মূল ক্যাশ — পূর্ণ স্বচ্ছতা ও জবাবদিহিতার সাথে পরিচালিত।",
  ctaLabel: "পূর্ণ আর্থিক প্রতিবেদন",
  ctaHref: "/financial-reports",
} as const;

export const DEMO_FINANCIAL_METRICS: FinancialMetricMock[] = [
  {
    id: "permanent-balance",
    numberBadge: "০১",
    label: "বর্তমান অবশিষ্ট অর্থ (স্থায়ী তহবিল)",
    amountBdt: 535000,
    prefix: "৳ ",
    supportingText: "স্থায়ী তহবিলের বর্তমান নিট স্থিতি",
    tone: "primary",
  },
  {
    id: "qard-capital",
    numberBadge: "০২",
    label: "মোট জমাকৃত মূলধন (কর্জে হাসানা তহবিলে অবদান)",
    amountBdt: 1245000,
    prefix: "৳ ",
    supportingText: "কর্জে হাসানা আবর্তনশীল তহবিল",
    tone: "accent",
  },
  {
    id: "humanitarian-disbursed",
    numberBadge: "০৩",
    label: "মোট বিতরণকৃত অর্থ (সাধারণ মানবিক সহায়তা)",
    amountBdt: 865000,
    prefix: "৳ ",
    supportingText: "শিক্ষা, চিকিৎসা ও জীবনমান উন্নয়ন ব্যয়",
    tone: "primary",
  },
  {
    id: "disaster-relief",
    numberBadge: "০৪",
    label: "মোট দুর্যোগ সহায়তা",
    amountBdt: 420000,
    prefix: "৳ ",
    supportingText: "বন্যা, শীতবস্ত্র ও জরুরি ত্রাণ সহায়তা",
    tone: "accent",
  },
];
