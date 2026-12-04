/**
 * Local mock donation funds for KJFR editorial fund list.
 */

export interface EditorialFundMock {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  statusLabel: string;
  icon: "hand-coins" | "graduation-cap" | "heart-pulse" | "umbrella";
  donateHref: string;
}

export const DEMO_FUNDS_HEADER = {
  eyebrow: "SUPPORT OUR CAUSES",
  title: "আপনার অনুদান পৌঁছে দিন প্রয়োজনের জায়গায়",
  subtitle: "নির্দিষ্ট মানবিক খাতে সরাসরি ও স্বচ্ছভাবে অনুদান প্রদানের জন্য আমাদের সক্রিয় তহবিলসমূহ।",
  allFundsHref: "/donate",
} as const;

export const DEMO_DONATION_FUNDS: EditorialFundMock[] = [
  {
    id: "fund-karye-hasana",
    slug: "karye-hasana-interest-free-fund",
    title: "কর্জে হাসানা (সুদমুক্ত স্বনির্ভরতা) তহবিল",
    shortDescription:
      "অসহায় ও পরিশ্রমী পরিবারকে সুদমুক্ত পুঁজি, সেলাই মেশিন ও ক্ষুদ্র কর্মসংস্থানের উপকরণ সহায়তা।",
    statusLabel: "সক্রিয় তহবিল",
    icon: "hand-coins",
    donateHref: "/donate?fund=fund-karye-hasana",
  },
  {
    id: "fund-education",
    slug: "education-scholarship-fund",
    title: "মেধাবী ও দরিদ্র শিক্ষার্থী শিক্ষা বৃত্তি তহবিল",
    shortDescription:
      "চরাঞ্চলের অসচ্ছল ও এতিম শিক্ষার্থীদের পাঠ্যবই, স্কুল ড্রেস এবং নিয়মিত শিক্ষা বৃত্তি প্রদান।",
    statusLabel: "সক্রিয় তহবিল",
    icon: "graduation-cap",
    donateHref: "/donate?fund=fund-education",
  },
  {
    id: "fund-disaster-relief",
    slug: "flood-and-winter-relief",
    title: "বন্যা ও শীতকালীন জরুরি ত্রাণ তহবিল",
    shortDescription:
      "নদীভাঙন, বন্যা ও শীতের প্রকোপে ক্ষতিগ্রস্ত মানুষের জন্য শুকনো খাবার, বিশুদ্ধ পানি ও শীতবস্ত্র।",
    statusLabel: "জরুরি তহবিল",
    icon: "umbrella",
    donateHref: "/donate?fund=fund-disaster-relief",
  },
  {
    id: "fund-general",
    slug: "general-welfare-fund",
    title: "সাধারণ জনকল্যাণ ও চিকিৎসা সহায়তা তহবিল",
    shortDescription:
      "অসুস্থ ও অসহায় রোগীদের জরুরি চিকিৎসা, চক্ষু অপারেশন ও সাধারণ মানবিক সহায়তা কার্যক্রম।",
    statusLabel: "সক্রিয় তহবিল",
    icon: "heart-pulse",
    donateHref: "/donate?fund=fund-general",
  },
];
