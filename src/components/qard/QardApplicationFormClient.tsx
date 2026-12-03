"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, FileCheck2, HandCoins, Loader2 } from "lucide-react";
import {
  qardApplicationSchema,
  type QardApplicationInput,
  type QardApplicationValues,
} from "@/lib/validations/qard";
import { formatBdt } from "@/lib/utils/format";
import { useUiStore } from "@/store/use-ui-store";
import { Button } from "@/components/ui/Button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils/cn";

const QARD_PURPOSE_OPTIONS = [
  "ক্ষুদ্র ব্যবসা পুঁজি",
  "সেলাই ও হস্তশিল্প",
  "কৃষি ও গবাদিপশু",
  "জরুরি চিকিৎসা সহায়তা",
  "শিক্ষা ও দক্ষতা উন্নয়ন",
] as const;

function generateQardReference(): string {
  const randomSuffix =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID().replace(/-/g, "").slice(0, 4).toUpperCase()
      : String(1000 + (Date.now() % 9000));
  return `QH-${new Date().getFullYear()}-${randomSuffix}`;
}

export function QardApplicationFormClient() {
  const headingId = useId();
  const nameId = useId();
  const mobileId = useId();
  const nidId = useId();
  const addressId = useId();
  const purposeId = useId();
  const amountId = useId();
  const guarantorNameId = useId();
  const guarantorMobileId = useId();
  const descId = useId();

  const addQardApplication = useUiStore((s) => s.addQardApplication);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submittedAmount, setSubmittedAmount] = useState<number | null>(null);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QardApplicationInput, unknown, QardApplicationValues>({
    resolver: zodResolver(qardApplicationSchema),
    mode: "onTouched",
    defaultValues: {
      applicantName: "",
      mobileNumber: "",
      nidNumber: "",
      address: "",
      purposeCategory: "",
      requestedAmount: "",
      guarantorName: "",
      guarantorMobile: "",
      description: "",
    },
  });

  const onSubmit = async (values: QardApplicationValues) => {
    const referenceCode = generateQardReference();

    addQardApplication({
      referenceCode,
      applicantName: values.applicantName,
      mobileNumber: values.mobileNumber,
      purposeCategory: values.purposeCategory,
      requestedAmount: values.requestedAmount,
      address: values.address,
      status: "যাচাইয়ের অপেক্ষায়",
      submittedAt: new Date().toISOString(),
    });

    setSubmittedRef(referenceCode);
    setSubmittedAmount(values.requestedAmount);
    reset();
  };

  if (submittedRef) {
    return (
      <div className="rounded-2xl border border-[#078747]/30 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#078747]/12 text-[#078747]">
            <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-2xl font-extrabold text-[#202923]">
            কর্জে হাসানার আবেদন গৃহীত হয়েছে
          </h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-[#68746C]">
            আমাদের মাঠ পর্যায়ের যাচাই কমিটি আপনার তথ্য পর্যালোচনা করে পরবর্তী ৩ কার্যদিবসের মধ্যে আপনার সাথে যোগাযোগ করবে।
          </p>

          <div className="mt-6 w-full max-w-md rounded-xl border border-[#DCE5DF] bg-[#F8FAF8] p-4 text-left text-sm">
            <div className="flex items-center justify-between py-1">
              <span className="text-[#68746C]">ট্র্যাকিং নম্বর</span>
              <span className="font-mono font-bold text-[#078747]">{submittedRef}</span>
            </div>
            {submittedAmount ? (
              <div className="flex items-center justify-between border-t border-[#DCE5DF] py-1.5">
                <span className="text-[#68746C]">আবেদিত পরিমাণ</span>
                <span className="font-bold text-[#202923]">{formatBdt(submittedAmount)}</span>
              </div>
            ) : null}
            <div className="flex items-center justify-between border-t border-[#DCE5DF] py-1.5">
              <span className="text-[#68746C]">বর্তমান অবস্থা</span>
              <span className="rounded bg-[#E6B85C]/30 px-2 py-0.5 text-xs font-bold text-[#202923]">
                যাচাইয়ের অপেক্ষায়
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button type="button" variant="primary" size="md" onClick={() => setSubmittedRef(null)}>
              <FileCheck2 className="h-4 w-4" aria-hidden="true" />
              <span>নতুন আবেদন করুন</span>
            </Button>
            <Button asChild variant="outline" size="md">
              <Link href="/account">আমার অ্যাকাউন্টে স্ট্যাটাস দেখুন</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#DCE5DF] bg-white p-6 shadow-sm sm:p-8">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#078747]/12 text-[#078747]">
          <HandCoins className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h2 id={headingId} className="text-xl font-extrabold text-[#202923] sm:text-2xl">
            অনলাইন কর্জে হাসানা আবেদন ফরম
          </h2>
          <p className="text-xs text-[#68746C] sm:text-sm">
            সঠিক তথ্য দিয়ে ফরমটি পূরণ করুন — সম্পূর্ণ সুদমুক্ত ও কোনো প্রক্রিয়াকরণ ফি নেই।
          </p>
        </div>
      </div>

      <form
        aria-labelledby={headingId}
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-6 space-y-4"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={nameId} className="mb-1.5 block text-sm font-bold text-[#202923]">
              আবেদনকারীর পূর্ণ নাম <span className="text-[#790208]">*</span>
            </label>
            <input
              id={nameId}
              type="text"
              placeholder="যেমন: মো. আব্দুল করিম"
              aria-invalid={errors.applicantName ? "true" : undefined}
              {...register("applicantName")}
              className={cn(
                "min-h-[48px] w-full rounded-lg border bg-[#F8FAF8] px-4 py-2.5 text-base text-[#202923] focus:bg-white focus-visible:outline-2 focus-visible:outline-[#078747]",
                errors.applicantName ? "border-[#790208]" : "border-[#DCE5DF]",
              )}
            />
            {errors.applicantName ? (
              <p role="alert" className="mt-1 text-xs font-semibold text-[#790208]">
                {errors.applicantName.message}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor={mobileId} className="mb-1.5 block text-sm font-bold text-[#202923]">
              মোবাইল নম্বর <span className="text-[#790208]">*</span>
            </label>
            <input
              id={mobileId}
              type="tel"
              inputMode="tel"
              placeholder="017XXXXXXXX"
              aria-invalid={errors.mobileNumber ? "true" : undefined}
              {...register("mobileNumber")}
              className={cn(
                "min-h-[48px] w-full rounded-lg border bg-[#F8FAF8] px-4 py-2.5 text-base text-[#202923] focus:bg-white focus-visible:outline-2 focus-visible:outline-[#078747]",
                errors.mobileNumber ? "border-[#790208]" : "border-[#DCE5DF]",
              )}
            />
            {errors.mobileNumber ? (
              <p role="alert" className="mt-1 text-xs font-semibold text-[#790208]">
                {errors.mobileNumber.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={nidId} className="mb-1.5 block text-sm font-bold text-[#202923]">
              জাতীয় পরিচয়পত্র (NID) নম্বর <span className="text-[#790208]">*</span>
            </label>
            <input
              id={nidId}
              type="text"
              inputMode="numeric"
              placeholder="১০ বা ১৭ ডিজিটের NID নম্বর"
              aria-invalid={errors.nidNumber ? "true" : undefined}
              {...register("nidNumber")}
              className={cn(
                "min-h-[48px] w-full rounded-lg border bg-[#F8FAF8] px-4 py-2.5 text-base text-[#202923] focus:bg-white focus-visible:outline-2 focus-visible:outline-[#078747]",
                errors.nidNumber ? "border-[#790208]" : "border-[#DCE5DF]",
              )}
            />
            {errors.nidNumber ? (
              <p role="alert" className="mt-1 text-xs font-semibold text-[#790208]">
                {errors.nidNumber.message}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor={purposeId} className="mb-1.5 block text-sm font-bold text-[#202923]">
              সহায়তার খাত <span className="text-[#790208]">*</span>
            </label>
            <Controller
              name="purposeCategory"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger
                    id={purposeId}
                    aria-invalid={errors.purposeCategory ? "true" : undefined}
                    className="bg-[#F8FAF8]"
                  >
                    <SelectValue placeholder="খাত নির্বাচন করুন" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>কর্জে হাসানার খাতসমূহ</SelectLabel>
                      {QARD_PURPOSE_OPTIONS.map((option) => (
                        <SelectItem key={option} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              )}
            />
            {errors.purposeCategory ? (
              <p role="alert" className="mt-1 text-xs font-semibold text-[#790208]">
                {errors.purposeCategory.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={amountId} className="mb-1.5 block text-sm font-bold text-[#202923]">
              কাঙ্ক্ষিত পরিমাণ (৳ ২,০০০ — ৫০,০০০) <span className="text-[#790208]">*</span>
            </label>
            <input
              id={amountId}
              type="text"
              inputMode="numeric"
              placeholder="যেমন: ১৫০০০"
              aria-invalid={errors.requestedAmount ? "true" : undefined}
              {...register("requestedAmount")}
              className={cn(
                "min-h-[48px] w-full rounded-lg border bg-[#F8FAF8] px-4 py-2.5 text-base text-[#202923] focus:bg-white focus-visible:outline-2 focus-visible:outline-[#078747]",
                errors.requestedAmount ? "border-[#790208]" : "border-[#DCE5DF]",
              )}
            />
            {errors.requestedAmount ? (
              <p role="alert" className="mt-1 text-xs font-semibold text-[#790208]">
                {errors.requestedAmount.message}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor={addressId} className="mb-1.5 block text-sm font-bold text-[#202923]">
              বর্তমান ঠিকানা (গ্রাম, ওয়ার্ড, ইউনিয়ন) <span className="text-[#790208]">*</span>
            </label>
            <input
              id={addressId}
              type="text"
              placeholder="যেমন: যাদুরচর, ওয়ার্ড ৩, রৌমারী"
              aria-invalid={errors.address ? "true" : undefined}
              {...register("address")}
              className={cn(
                "min-h-[48px] w-full rounded-lg border bg-[#F8FAF8] px-4 py-2.5 text-base text-[#202923] focus:bg-white focus-visible:outline-2 focus-visible:outline-[#078747]",
                errors.address ? "border-[#790208]" : "border-[#DCE5DF]",
              )}
            />
            {errors.address ? (
              <p role="alert" className="mt-1 text-xs font-semibold text-[#790208]">
                {errors.address.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={guarantorNameId} className="mb-1.5 block text-sm font-bold text-[#202923]">
              স্থানীয় জামিনদারের নাম <span className="text-[#790208]">*</span>
            </label>
            <input
              id={guarantorNameId}
              type="text"
              placeholder="পরিচিত স্থানীয় ব্যক্তির নাম"
              aria-invalid={errors.guarantorName ? "true" : undefined}
              {...register("guarantorName")}
              className={cn(
                "min-h-[48px] w-full rounded-lg border bg-[#F8FAF8] px-4 py-2.5 text-base text-[#202923] focus:bg-white focus-visible:outline-2 focus-visible:outline-[#078747]",
                errors.guarantorName ? "border-[#790208]" : "border-[#DCE5DF]",
              )}
            />
            {errors.guarantorName ? (
              <p role="alert" className="mt-1 text-xs font-semibold text-[#790208]">
                {errors.guarantorName.message}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor={guarantorMobileId}
              className="mb-1.5 block text-sm font-bold text-[#202923]"
            >
              জামিনদারের মোবাইল নম্বর <span className="text-[#790208]">*</span>
            </label>
            <input
              id={guarantorMobileId}
              type="tel"
              inputMode="tel"
              placeholder="017XXXXXXXX"
              aria-invalid={errors.guarantorMobile ? "true" : undefined}
              {...register("guarantorMobile")}
              className={cn(
                "min-h-[48px] w-full rounded-lg border bg-[#F8FAF8] px-4 py-2.5 text-base text-[#202923] focus:bg-white focus-visible:outline-2 focus-visible:outline-[#078747]",
                errors.guarantorMobile ? "border-[#790208]" : "border-[#DCE5DF]",
              )}
            />
            {errors.guarantorMobile ? (
              <p role="alert" className="mt-1 text-xs font-semibold text-[#790208]">
                {errors.guarantorMobile.message}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label htmlFor={descId} className="mb-1.5 block text-sm font-bold text-[#202923]">
            প্রয়োজন ও পরিশোধ পরিকল্পনার বিবরণ <span className="text-[#790208]">*</span>
          </label>
          <textarea
            id={descId}
            rows={4}
            placeholder="কী কাজে তহবিলটি ব্যবহার করবেন এবং কীভাবে মাসিক সহজ কিস্তিতে ফেরত দেবেন তা সংক্ষেপে লিখুন..."
            aria-invalid={errors.description ? "true" : undefined}
            {...register("description")}
            className={cn(
              "w-full rounded-lg border bg-[#F8FAF8] px-4 py-3 text-base text-[#202923] focus:bg-white focus-visible:outline-2 focus-visible:outline-[#078747]",
              errors.description ? "border-[#790208]" : "border-[#DCE5DF]",
            )}
          />
          {errors.description ? (
            <p role="alert" className="mt-1 text-xs font-semibold text-[#790208]">
              {errors.description.message}
            </p>
          ) : null}
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
          className="w-full"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>আবেদন জমা হচ্ছে...</span>
            </>
          ) : (
            <>
              <HandCoins className="h-5 w-5" aria-hidden="true" />
              <span>কর্জে হাসানার আবেদন জমা দিন</span>
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
