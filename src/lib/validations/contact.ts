import { z } from "zod";
import { BD_MOBILE_REGEX, normalizeBangladeshMobile } from "./common";

const emailCheck = z.string().email();

export const contactInquirySchema = z.object({
  name: z
    .string({ error: "আপনার নাম লিখুন।" })
    .trim()
    .min(2, "নাম কমপক্ষে ২ অক্ষরের হতে হবে।")
    .max(100, "নাম সর্বোচ্চ ১০০ অক্ষরের হতে পারবে।"),
  mobileOrEmail: z
    .string({ error: "মোবাইল নম্বর অথবা ইমেইল লিখুন।" })
    .trim()
    .max(120, "তথ্যটি অতিরিক্ত দীর্ঘ।")
    .refine(
      (val) => {
        if (emailCheck.safeParse(val).success) return true;
        return BD_MOBILE_REGEX.test(normalizeBangladeshMobile(val));
      },
      {
        message: "সঠিক ১১ ডিজিটের মোবাইল নম্বর অথবা বৈধ ইমেইল ঠিকানা লিখুন।",
      },
    ),
  subject: z
    .string({ error: "বিষয় নির্বাচন বা উল্লেখ করুন।" })
    .trim()
    .min(3, "বিষয় কমপক্ষে ৩ অক্ষরের হতে হবে।")
    .max(150, "বিষয় সর্বোচ্চ ১৫০ অক্ষরের হতে পারবে।"),
  message: z
    .string({ error: "আপনার বার্তা লিখুন।" })
    .trim()
    .min(10, "বার্তা কমপক্ষে ১০ অক্ষরের হতে হবে।")
    .max(1500, "বার্তা সর্বোচ্চ ১৫০০ অক্ষরের মধ্যে লিখুন।"),
});

export type ContactInquiryInput = z.input<typeof contactInquirySchema>;
export type ContactInquiryValues = z.output<typeof contactInquirySchema>;
