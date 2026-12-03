import { z } from "zod";
import { normalizeDigits } from "@/lib/utils/format";
import {
  bangladeshMobileSchema,
  donationAmountSchema,
  optionalTrimmedText,
  TRANSACTION_ID_REGEX,
} from "./common";

export const donationStepOneSchema = z.object({
  donationFundId: z
    .string({ error: "অনুগ্রহ করে একটি অনুদান তহবিল নির্বাচন করুন।" })
    .trim()
    .min(1, "অনুগ্রহ করে একটি অনুদান তহবিল নির্বাচন করুন।"),
  mobileNumber: bangladeshMobileSchema,
  amount: donationAmountSchema,
});

export type DonationStepOneInput = z.input<typeof donationStepOneSchema>;
export type DonationStepOneValues = z.output<typeof donationStepOneSchema>;

export const donationSubmissionSchema = z.object({
  donationFundId: z.string().trim().min(1, "অনুদান তহবিল নির্বাচন করুন।"),
  donorName: optionalTrimmedText(100, "নাম সর্বোচ্চ ১০০ অক্ষরের মধ্যে হতে হবে।"),
  mobileNumber: bangladeshMobileSchema,
  amount: donationAmountSchema,
  paymentMethodId: z.string().trim().min(1, "একটি পেমেন্ট মাধ্যম নির্বাচন করুন।"),
  senderNumber: z
    .string({ error: "প্রেরকের নম্বর বা অ্যাকাউন্ট নম্বর আবশ্যক।" })
    .trim()
    .transform((val) => normalizeDigits(val).replace(/\s+/g, ""))
    .refine((val) => val.length >= 6 && val.length <= 40, {
      message: "সঠিক প্রেরকের মোবাইল বা ব্যাংক অ্যাকাউন্ট নম্বর লিখুন (৬–৪০ অক্ষর)।",
    }),
  transactionId: z
    .string({ error: "ট্রানজেকশন আইডি (TrxID) আবশ্যক।" })
    .trim()
    .transform((val) => normalizeDigits(val).replace(/\s+/g, "").toUpperCase())
    .refine((val) => TRANSACTION_ID_REGEX.test(val), {
      message: "সঠিক ট্রানজেকশন আইডি লিখুন (৪–৬৪ অক্ষর, শুধু ইংরেজি অক্ষর ও সংখ্যা)।",
    }),
  note: optionalTrimmedText(300, "মন্তব্য সর্বোচ্চ ৩০০ অক্ষরের মধ্যে লিখুন।"),
});

export type DonationSubmissionInput = z.input<typeof donationSubmissionSchema>;
export type DonationSubmissionValues = z.output<typeof donationSubmissionSchema>;

export const donationDraftSchema = z.object({
  donationFundId: z.string().min(1),
  donationFundTitle: z.string().min(1),
  donationFundSlug: z.string().optional(),
  mobileNumber: z.string().min(11),
  amount: z.number().min(10).max(10_000_000),
  createdAt: z.string(),
});
