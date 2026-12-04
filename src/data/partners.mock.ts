/**
 * Demonstration partner organization directory entries.
 * Mark as placeholder directory until verified institutional partners are added.
 */

export interface EditorialPartnerMock {
  id: string;
  name: string;
  shortDescription: string;
  monogram: string;
  logoUrl: string;
}

export const DEMO_PARTNERS_HEADER = {
  eyebrow: "OUR PARTNERS",
  title: "সহযোগী প্রতিষ্ঠান",
  subtitle: "মাঠ পর্যায়ের মানবিক কার্যক্রম বাস্তবায়নে সম্মিলিতভাবে কাজ করা সহযোগী উদ্যোগ (নমুনা)।",
} as const;

export const DEMO_PARTNERS: EditorialPartnerMock[] = [
  {
    id: "partner-1",
    name: "রৌমারী শিক্ষা সহায়তা ফোরাম",
    shortDescription: "স্থানীয় প্রাথমিক ও মাধ্যমিক বিদ্যালয় সমন্বয় সহযোগী",
    monogram: "RS",
    logoUrl: "/images/partners/partner-education.svg",
  },
  {
    id: "partner-2",
    name: "ব্রহ্মপুত্র চর উন্নয়ন নেটওয়ার্ক",
    shortDescription: "চরাঞ্চল দুর্যোগ প্রস্তুতি ও জরুরি ত্রাণ সমন্বয়",
    monogram: "BC",
    logoUrl: "/images/partners/partner-riverine.svg",
  },
  {
    id: "partner-3",
    name: "কুড়িগ্রাম কমিউনিটি স্বাস্থ্য সেবা",
    shortDescription: "ভ্রাম্যমাণ মেডিকেল ক্যাম্প ও চক্ষু চিকিৎসা সহায়তা",
    monogram: "KH",
    logoUrl: "/images/partners/partner-health.svg",
  },
  {
    id: "partner-4",
    name: "উত্তরাঞ্চল যুব স্বেচ্ছাসেবী সংঘ",
    shortDescription: "মাঠ পর্যায়ে জরিপ, স্বেচ্ছাসেবী ও বিতরণ সমন্বয়",
    monogram: "UY",
    logoUrl: "/images/partners/partner-volunteer.svg",
  },
];
