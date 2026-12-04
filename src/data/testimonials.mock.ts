/**
 * Demonstration community testimonials (fictional placeholders for UI design).
 * Replace with genuine verified quotes before publishing live endorsements.
 */

export interface EditorialTestimonialMock {
  id: string;
  quote: string;
  authorName: string;
  roleOrRelationship: string;
  location: string;
  isFeatured?: boolean;
}

export const DEMO_TESTIMONIALS_HEADER = {
  eyebrow: "COMMUNITY VOICES",
  title: "মানুষের আস্থা ও অভিজ্ঞতার কথা",
  subtitle: "উপকারভোগী, দাতা এবং স্থানীয় সুধীজনের অভিজ্ঞতা ও মতামত (নমুনা উদ্ধৃতি)।",
} as const;

export const DEMO_TESTIMONIALS: EditorialTestimonialMock[] = [
  {
    id: "test-sample-1",
    quote:
      "কোনো ধরনের সুদ ছাড়াই পাওয়া পুঁজি আমাদের পরিবারের ছোট দোকানটি আবার দাঁড় করাতে সাহায্য করেছে। আজ নিজের পরিশ্রমে সম্মানজনকভাবে সংসার চালাতে পারছি—এটাই আমাদের জন্য সবচেয়ে বড় পাওয়া।",
    authorName: "নমুনা উপকারভোগী — ১",
    roleOrRelationship: "ক্ষুদ্র ব্যবসায়ী, কর্জে হাসানা সহায়তা",
    location: "রৌমারী সদর, কুড়িগ্রাম",
    isFeatured: true,
  },
  {
    id: "test-sample-2",
    quote:
      "প্রতিটি অনুদানের পর স্বেচ্ছাসেবকরা যেভাবে সরেজমিনে যাচাই করে প্রকৃত অভাবী মানুষের হাতে সহায়তা পৌঁছে দেন, তা আমাদের মতো দাতাদের গভীর আস্থা জোগায়।",
    authorName: "নমুনা দাতা সদস্য — ২",
    roleOrRelationship: "নিয়মিত দাতা ও শুভানুধ্যায়ী",
    location: "কুড়িগ্রাম",
    isFeatured: false,
  },
  {
    id: "test-sample-3",
    quote:
      "চরাঞ্চলের শিক্ষার্থীদের জন্য নিয়মিত পাঠ্যবই ও বৃত্তির ব্যবস্থা করায় অনেক ঝরে পড়া শিক্ষার্থী আবার বিদ্যালয়ে ফিরতে পেরেছে।",
    authorName: "নমুনা শিক্ষাবিদ — ৩",
    roleOrRelationship: "স্থানীয় বিদ্যালয় শিক্ষক",
    location: "শৌলমারী, রৌমারী",
    isFeatured: false,
  },
];
