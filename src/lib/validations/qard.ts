import { z } from "zod";
import { normalizeDigits } from "@/lib/utils/format";
import { bangladeshMobileSchema } from "./common";

export const qardApplicationSchema = z.object({
  applicantName: z
    .string({ error: "আবেদনকারীর পূর্ণ নাম লিখুন।" })
    .trim()
    .min(3, "পূর্ণ নাম কমপক্ষে ৩ অক্ষরের হতে হবে।")
    .max(100, "নাম সর্বোচ্চ ১০০ অক্ষরের মধ্যে রাখুন।"),
  mobileNumber: bangladeshMobileSchema,
  nidNumber: z
    .string({ error: "জাতীয় পরিচয়পত্র নম্বর লিখুন।" })
    .trim()
    .transform((val) => normalizeDigits(val).replace(/[\s-]/g, ""))
    .refine((val) => /^\d{10}$|^\d{13}$|^\d{17}$/.test(val), {
      message: "১০, ১৩ অথবা ১৭ ডিজিটের সঠিক NID নম্বর দিন।",
    }),
  address: z
    .string({ error: "পূর্ণ ঠিকানা লিখুন।" })
    .trim()
    .min(5, "গ্রাম, ওয়ার্ড ও ইউনিয়নের নামসহ পূর্ণ ঠিকানা লিখুন।")
    .max(200, "ঠিকানা সর্বোচ্চ ২০০ অক্ষরের মধ্যে রাখুন।"),
  purposeCategory: z
    .string({ error: "সহায়তার খাত নির্বাচন করুন।" })
    .trim()
    .min(2, "সহায়তার খাত নির্বাচন করুন।"),
  requestedAmount: z
    .string({ error: "কাঙ্ক্ষিত টাকার পরিমাণ লিখুন।" })
    .trim()
    .transform((val) => Number(normalizeDigits(val).replace(/,/g, "")))
    .refine((val) => Number.isFinite(val) && val >= 2000 && val <= 50000, {
      message: "কর্জে হাসানা আবেদনের পরিমাণ ২,০০০ থেকে ৫০,০০০ টাকার মধ্যে হতে হবে।",
    }),
  guarantorName: z
    .string({ error: "স্থানীয় জামিনদারের নাম লিখুন।" })
    .trim()
    .min(3, "জামিনদারের পূর্ণ নাম লিখুন।")
    .max(100, "নাম সর্বোচ্চ ১০০ অক্ষরের মধ্যে রাখুন।"),
  guarantorMobile: bangladeshMobileSchema,
  description: z
    .string({ error: "প্রয়োজনের সংক্ষিপ্ত বিবরণ লিখুন।" })
    .trim()
    .min(15, "অনুগ্রহ করে কমপক্ষে ১৫ অক্ষরে আপনার প্রয়োজন ও কর্মপরিকল্পনা লিখুন।")
    .max(1200, "বিবরণ সর্বোচ্চ ১২০০ অক্ষরের মধ্যে রাখুন।"),
});

export type QardApplicationInput = z.input<typeof qardApplicationSchema>;
export type QardApplicationValues = z.output<typeof qardApplicationSchema>;
