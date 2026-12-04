/**
 * Demonstration financial metrics for UI display only (no backend connection).
 * Replace with verified audited statements when publishing official accounts.
 */

export interface FinancialMetricMock {
  id: "cash-in" | "installment-collected" | "expense-disbursed" | "net-cash";
  label: string;
  amountBdt: number;
  prefix?: string;
  supportingText: string;
  tone: "neutral" | "primary" | "accent";
}

export const DEMO_FINANCIAL_HEADER = {
  eyebrow: "FINANCIAL TRANSPARENCY",
  title: "সার্বিক সমন্বিত হিসাব",
  subtitle: "সার্বিক ব্যালেন্স শিট ও মূল ক্যাশ — পূর্ণ স্বচ্ছতা ও জবাবদিহিতার সাথে পরিচালিত।",
  ctaLabel: "পূর্ণ আর্থিক প্রতিবেদন",
  ctaHref: "/financial-reports",
  footnote: "* নমুনা সমন্বিত হিসাব (৩টি সক্রিয় তহবিলের ওপর ভিত্তি করে প্রদর্শিত ডেমোনস্ট্রেশন ডেটা)",
} as const;

export const DEMO_FINANCIAL_METRICS: FinancialMetricMock[] = [
  {
    id: "cash-in",
    label: "৩ ফান্ডের মোট ক্যাশ ইন",
    amountBdt: 63500,
    prefix: "৳ ",
    supportingText: "নমুনা তহবিল সংগ্রহ",
    tone: "neutral",
  },
  {
    id: "installment-collected",
    label: "মোট কিস্তি আদায়",
    amountBdt: 51998,
    prefix: "+৳ ",
    supportingText: "আবর্তনশীল আসল ফেরত",
    tone: "primary",
  },
  {
    id: "expense-disbursed",
    label: "মোট খরচ ও ঋণ বিতরণ",
    amountBdt: 88996,
    prefix: "−৳ ",
    supportingText: "সরাসরি মাঠ পর্যায়ে ব্যয়",
    tone: "accent",
  },
  {
    id: "net-cash",
    label: "মোট অবশিষ্ট নেট ক্যাশ",
    amountBdt: 63500 + 51998 - 88996,
    prefix: "৳ ",
    supportingText: "সমন্বিত স্থিতি",
    tone: "primary",
  },
];
