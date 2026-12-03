import { z } from "zod";
import { normalizeDigits } from "@/lib/utils/format";

export const adminHeroSchema = z.object({
  headlineBn: z
    .string()
    .trim()
    .min(3, "বাংলা শিরোনাম কমপক্ষে ৩ অক্ষরের হতে হবে।")
    .max(160),
  headlineEn: z
    .string()
    .trim()
    .min(3, "ইংরেজি শিরোনাম কমপক্ষে ৩ অক্ষরের হতে হবে।")
    .max(160),
  subtitle: z.string().trim().min(3, "উপ-শিরোনাম লিখুন।").max(220),
  description: z.string().trim().min(10, "বিবরণ কমপক্ষে ১০ অক্ষরের লিখুন।").max(600),
  imageUrl: z.string().trim().min(1, "হিরো ছবি সংযুক্ত করুন।"),
  imageAlt: z.string().trim().min(2, "ছবির Alt টেক্সট লিখুন।").max(200),
  founderName: z.string().trim().min(2, "প্রতিষ্ঠাতার নাম লিখুন।").max(120),
  founderTitle: z.string().trim().min(2, "পদবি লিখুন।").max(120),
  founderOrganization: z.string().trim().min(2, "প্রতিষ্ঠানের নাম লিখুন।").max(150),
  primaryButtonText: z.string().trim().min(1, "প্রাথমিক বাটন টেক্সট লিখুন।").max(60),
  primaryButtonUrl: z.string().trim().min(1, "প্রাথমিক বাটন URL লিখুন।").max(200),
  secondaryButtonText: z.string().trim().max(60).optional().or(z.literal("")),
  secondaryButtonUrl: z.string().trim().max(200).optional().or(z.literal("")),
  isActive: z.boolean(),
});

export type AdminHeroFormValues = z.infer<typeof adminHeroSchema>;

export const adminDonationFundSchema = z.object({
  nameBn: z.string().trim().min(3, "তহবিলের বাংলা নাম লিখুন।").max(160),
  nameEn: z.string().trim().max(160).optional().or(z.literal("")),
  slug: z
    .string()
    .trim()
    .min(3, "ইউনিক স্লাগ লিখুন (যেমন: clean-water-fund)।")
    .regex(/^[a-z0-9-]+$/, "স্লাগে শুধুমাত্র ছোট হাতের ইংরেজি অক্ষর, সংখ্যা ও হাইফেন ব্যবহার করুন।"),
  shortDescription: z.string().trim().min(10, "সংক্ষিপ্ত বিবরণ লিখুন।").max(400),
  fullDescription: z.string().trim().min(15, "বিস্তারিত বিবরণ লিখুন।").max(3000),
  coverImageUrl: z.string().trim().min(1, "কভার ছবি যুক্ত করুন।"),
  donationTarget: z
    .string()
    .trim()
    .optional()
    .or(z.literal(""))
    .refine((val) => {
      if (!val) return true;
      const num = Number(normalizeDigits(val).replace(/,/g, ""));
      return Number.isFinite(num) && num >= 0;
    }, "সঠিক লক্ষ্যমাত্রার অঙ্ক দিন।"),
  isActive: z.boolean(),
  isPublished: z.boolean(),
  isDonationEnabled: z.boolean(),
  isFeatured: z.boolean(),
  displayOrder: z.number().int().min(1, "ক্রম ১ বা তার বেশি হতে হবে।").max(999),
});

export type AdminDonationFundFormValues = z.infer<typeof adminDonationFundSchema>;

export const adminPaymentMethodSchema = z
  .object({
    code: z.enum(["bkash", "nagad", "rocket", "bank_transfer"]),
    name: z.string().trim().min(2, "পেমেন্ট মাধ্যমের নাম লিখুন।").max(80),
    paymentType: z.string().trim().min(2, "পেমেন্টের ধরন লিখুন।").max(100),
    accountNumber: z.string().trim().min(5, "প্রাপক অ্যাকাউন্ট নম্বর লিখুন।").max(80),
    accountHolderName: z.string().trim().min(3, "অ্যাকাউন্ট হোল্ডারের নাম লিখুন।").max(140),
    bankName: z.string().trim().max(140).optional().or(z.literal("")),
    branchName: z.string().trim().max(140).optional().or(z.literal("")),
    routingNumber: z.string().trim().max(40).optional().or(z.literal("")),
    instructions: z.string().trim().min(10, "নির্দেশনা কমপক্ষে ১০ অক্ষরের হতে হবে।").max(1000),
    additionalNotes: z.string().trim().max(500).optional().or(z.literal("")),
    isActive: z.boolean(),
    displayOrder: z.number().int().min(1).max(99),
  })
  .superRefine((data, ctx) => {
    if (data.code === "bank_transfer") {
      if (!data.bankName?.trim()) {
        ctx.addIssue({
          code: "custom",
          path: ["bankName"],
          message: "ব্যাংক ট্রান্সফারের ক্ষেত্রে ব্যাংকের নাম আবশ্যক।",
        });
      }
      if (!data.branchName?.trim()) {
        ctx.addIssue({
          code: "custom",
          path: ["branchName"],
          message: "ব্যাংক ট্রান্সফারের ক্ষেত্রে শাখার নাম আবশ্যক।",
        });
      }
    }
  });

export type AdminPaymentMethodFormValues = z.infer<typeof adminPaymentMethodSchema>;

export const adminBeneficiaryStorySchema = z.object({
  titleBn: z.string().trim().min(5, "বাংলা শিরোনাম লিখুন।").max(180),
  titleEn: z.string().trim().max(180).optional().or(z.literal("")),
  beneficiaryName: z.string().trim().max(120).optional().or(z.literal("")),
  shortDescription: z.string().trim().min(10, "সংক্ষিপ্ত বিবরণ লিখুন।").max(500),
  fullDescription: z.string().trim().min(20, "বিস্তারিত বিবরণ লিখুন।").max(4000),
  coverImageUrl: z.string().trim().min(1, "কভার ছবি যুক্ত করুন।"),
  additionalImagesText: z.string().trim().max(1000).optional().or(z.literal("")),
  assistanceInfo: z.string().trim().min(3, "সহায়তার তথ্য উল্লেখ করুন।").max(220),
  isPublished: z.boolean(),
  isFeatured: z.boolean(),
  displayOrder: z.number().int().min(1).max(999),
  consentConfirmed: z
    .boolean()
    .refine((val) => val === true, {
      message: "গল্প সংরক্ষণের আগে উপকারভোগীর সম্মতি নিশ্চিত করুন।",
    }),
});

export type AdminBeneficiaryStoryFormValues = z.infer<typeof adminBeneficiaryStorySchema>;

export const adminActivitySchema = z
  .object({
    titleBn: z.string().trim().min(5, "কার্যক্রমের বাংলা শিরোনাম লিখুন।").max(180),
    titleEn: z.string().trim().max(180).optional().or(z.literal("")),
    shortDescription: z.string().trim().min(10, "সংক্ষিপ্ত বিবরণ লিখুন।").max(500),
    fullDescription: z.string().trim().min(15, "বিস্তারিত বিবরণ লিখুন।").max(4000),
    coverImageUrl: z.string().trim().min(1, "কভার ছবি যুক্ত করুন।"),
    galleryImagesText: z.string().trim().max(1000).optional().or(z.literal("")),
    startDate: z.string().trim().min(4, "শুরুর তারিখ দিন।"),
    endDate: z.string().trim().optional().or(z.literal("")),
    location: z.string().trim().max(150).optional().or(z.literal("")),
    activityStatus: z.enum(["ONGOING", "UPCOMING", "COMPLETED", "ARCHIVED"]),
    isPublished: z.boolean(),
    displayOrder: z.number().int().min(1).max(999),
  })
  .superRefine((data, ctx) => {
    if (data.endDate && data.startDate && data.endDate < data.startDate) {
      ctx.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "সমাপ্তির তারিখ শুরুর তারিখের আগে হতে পারবে না।",
      });
    }
  });

export type AdminActivityFormValues = z.infer<typeof adminActivitySchema>;

export const adminAdvisorSchema = z.object({
  fullName: z.string().trim().min(3, "উপদেষ্টার পূর্ণ নাম লিখুন।").max(140),
  designation: z.string().trim().min(3, "পদবি লিখুন।").max(160),
  profileImageUrl: z.string().trim().min(1, "প্রোফাইল ছবি যুক্ত করুন।"),
  shortBiography: z.string().trim().min(10, "সংক্ষিপ্ত পরিচিতি লিখুন।").max(400),
  detailedBiography: z.string().trim().min(15, "বিস্তারিত পরিচিতি লিখুন।").max(3000),
  contactInfo: z.string().trim().max(160).optional().or(z.literal("")),
  isActive: z.boolean(),
  isPublished: z.boolean(),
  isFeatured: z.boolean(),
  displayOrder: z.number().int().min(1).max(999),
});

export type AdminAdvisorFormValues = z.infer<typeof adminAdvisorSchema>;

export const adminProfileSchema = z.object({
  fullName: z.string().trim().min(2, "ইংরেজি নাম লিখুন।").max(100),
  fullNameBn: z.string().trim().min(2, "বাংলা নাম লিখুন।").max(120),
  email: z.string().trim().email("বৈধ ইমেইল ঠিকানা লিখুন।"),
  phone: z.string().trim().min(6, "ফোন নম্বর লিখুন।").max(30),
  avatarUrl: z.string().trim().min(1, "প্রোফাইল ছবি যুক্ত করুন।"),
  organizationName: z.string().trim().min(3).max(160),
});

export type AdminProfileFormValues = z.infer<typeof adminProfileSchema>;

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(6, "বর্তমান পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।"),
    newPassword: z
      .string()
      .min(8, "নতুন পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।")
      .regex(/[A-Z]/, "অন্তত একটি বড় হাতের ইংরেজি অক্ষর থাকতে হবে।")
      .regex(/[0-9]/, "অন্তত একটি সংখ্যা থাকতে হবে।"),
    confirmPassword: z.string().min(1, "পাসওয়ার্ড নিশ্চিত করুন।"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "নতুন পাসওয়ার্ড ও কনফার্ম পাসওয়ার্ড মেলেনি।",
  });

export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>;
