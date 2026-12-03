import { z } from "zod";
import { normalizeDigits } from "@/lib/utils/format";

export const BD_MOBILE_REGEX = /^01[3-9]\d{8}$/;
export const TRANSACTION_ID_REGEX = /^[A-Za-z0-9\-_]{4,64}$/;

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

export const bangladeshMobileSchema = z
  .string({ error: "মোবাইল নম্বর আবশ্যক।" })
  .trim()
  .transform((val) => normalizeBangladeshMobile(val))
  .refine((val) => BD_MOBILE_REGEX.test(val), {
    message: "সঠিক ১১ ডিজিটের বাংলাদেশি মোবাইল নম্বর লিখুন (যেমন: 017XXXXXXXX)।",
  });

export const donationAmountSchema = z
  .string({ error: "অনুদানের পরিমাণ লিখুন।" })
  .trim()
  .transform((val) => Number(normalizeDigits(val).replace(/,/g, "")))
  .refine((val) => Number.isFinite(val) && val >= 10, {
    message: "সর্বনিম্ন ১০ টাকা অনুদান প্রদান করুন।",
  })
  .refine((val) => val <= 10_000_000, {
    message: "অনুদানের পরিমাণ ১,০০,০০,০০০ টাকার মধ্যে রাখুন।",
  });

export function optionalTrimmedText(maxLength: number, maxMessage: string) {
  return z
    .string()
    .trim()
    .max(maxLength, maxMessage)
    .optional()
    .or(z.literal(""));
}
