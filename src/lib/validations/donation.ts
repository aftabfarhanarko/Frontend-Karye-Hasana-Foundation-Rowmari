import { z } from "zod";
import { normalizeDigits } from "@/lib/utils/format";

const BD_MOBILE_REGEX = /^(?:\+?88)?01[3-9]\d{8}$/;

export function normalizeBangladeshMobile(raw: string): string {
  const digitsOnly = normalizeDigits(raw).replace(/[\s\-()]/g, "");
  if (digitsOnly.startsWith("+88")) {
    return digitsOnly.slice(3);
  }
  if (digitsOnly.startsWith("8801") && digitsOnly.length === 13) {
    return digitsOnly.slice(2);
  }
  return digitsOnly;
}

export const donationStepOneSchema = z.object({
  donationFundId: z
    .string({ error: "অনুগ্রহ করে একটি অনুদান তহবিল নির্বাচন করুন।" })
    .trim()
    .min(1, "অনুগ্রহ করে একটি অনুদান তহবিল নির্বাচন করুন।"),
  mobileNumber: z
    .string({ error: "মোবাইল নম্বর আবশ্যক।" })
    .trim()
    .transform((val) => normalizeBangladeshMobile(val))
    .refine((val) => BD_MOBILE_REGEX.test(val), {
      message: "সঠিক ১১ ডিজিটের বাংলাদেশি মোবাইল নম্বর লিখুন (যেমন: 017XXXXXXXX)।",
    }),
  amount: z
    .string({ error: "অনুদানের পরিমাণ লিখুন।" })
    .trim()
    .transform((val) => Number(normalizeDigits(val).replace(/,/g, "")))
    .refine((val) => Number.isFinite(val) && val >= 10, {
      message: "সর্বনিম্ন ১০ টাকা অনুদান প্রদান করুন।",
    })
    .refine((val) => val <= 10_000_000, {
      message: "অনুদানের পরিমাণ সীমার মধ্যে রাখুন।",
    }),
});

export type DonationStepOneInput = z.input<typeof donationStepOneSchema>;
export type DonationStepOneValues = z.output<typeof donationStepOneSchema>;

export const donationSubmissionSchema = z.object({
  donationFundId: z.string().trim().min(1, "অনুদান তহবিল নির্বাচন করুন।"),
  donorName: z
    .string()
    .trim()
    .max(100, "নাম সর্বোচ্চ ১০০ অক্ষরের মধ্যে হতে হবে।")
    .optional()
    .or(z.literal("")),
  mobileNumber: z
    .string()
    .trim()
    .transform((val) => normalizeBangladeshMobile(val))
    .refine((val) => BD_MOBILE_REGEX.test(val), {
      message: "সঠিক ১১ ডিজিটের মোবাইল নম্বর লিখুন।",
    }),
  amount: z
    .string()
    .trim()
    .transform((val) => Number(normalizeDigits(val).replace(/,/g, "")))
    .refine((val) => Number.isFinite(val) && val >= 10, {
      message: "সর্বনিম্ন ১০ টাকা অনুদান হতে হবে।",
    }),
  paymentMethodId: z.string().trim().min(1, "একটি পেমেন্ট মাধ্যম নির্বাচন করুন।"),
  senderNumber: z
    .string({ error: "প্রেরকের নম্বর বা অ্যাকাউন্ট নম্বর আবশ্যক।" })
    .trim()
    .min(6, "সঠিক প্রেরকের মোবাইল বা অ্যাকাউন্ট নম্বর লিখুন।")
    .max(40, "অ্যাকাউন্ট নম্বরটি সঠিক নয়।"),
  transactionId: z
    .string({ error: "ট্রানজেকশন আইডি (TrxID) আবশ্যক।" })
    .trim()
    .min(4, "সঠিক ট্রানজেকশন আইডি লিখুন (সর্বনিম্ন ৪ অক্ষর)।")
    .max(64, "ট্রানজেকশন আইডি সর্বোচ্চ ৬৪ অক্ষরের হতে পারবে।"),
  note: z.string().trim().max(300, "মন্তব্য সর্বোচ্চ ৩০০ অক্ষরের মধ্যে লিখুন।").optional(),
});

export type DonationSubmissionInput = z.input<typeof donationSubmissionSchema>;
export type DonationSubmissionValues = z.output<typeof donationSubmissionSchema>;

export const contactInquirySchema = z.object({
  name: z
    .string({ error: "আপনার নাম লিখুন।" })
    .trim()
    .min(2, "নাম কমপক্ষে ২ অক্ষরের হতে হবে।")
    .max(100, "নাম সর্বোচ্চ ১০০ অক্ষরের হতে পারবে।"),
  mobileOrEmail: z
    .string({ error: "মোবাইল নম্বর অথবা ইমেইল লিখুন।" })
    .trim()
    .min(5, "সঠিক মোবাইল নম্বর বা ইমেইল ঠিকানা লিখুন।")
    .max(120, "তথ্যটি অতিরিক্ত দীর্ঘ।"),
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
