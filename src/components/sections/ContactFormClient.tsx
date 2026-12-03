"use client";

import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useSubmitContactInquiry } from "@/hooks/use-public-data";
import {
  contactInquirySchema,
  type ContactInquiryInput,
} from "@/lib/validations/donation";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

export function ContactFormClient() {
  const formHeadingId = useId();
  const nameId = useId();
  const contactId = useId();
  const subjectId = useId();
  const messageId = useId();

  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const mutation = useSubmitContactInquiry();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInquiryInput>({
    resolver: zodResolver(contactInquirySchema),
    mode: "onTouched",
  });

  const onSubmit = async (values: ContactInquiryInput) => {
    if (mutation.isPending) return;
    setSubmitError(null);
    setSuccessMessage(null);

    try {
      const res = await mutation.mutateAsync(values);
      setSuccessMessage(res.message);
      reset();
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "বার্তা পাঠাতে সমস্যা হয়েছে। অনুগ্রহ করে পরে আবার চেষ্টা করুন।",
      );
    }
  };

  return (
    <div className="rounded-2xl border border-[#dce5df] bg-white p-6 shadow-sm sm:p-8">
      <h2 id={formHeadingId} className="text-xl font-extrabold text-[#032D23] sm:text-2xl">
        সরাসরি বার্তা পাঠান
      </h2>
      <p className="mt-1.5 text-sm text-[#68746C]">
        স্বেচ্ছাসেবক হিসেবে যুক্ত হতে, অনুদান সংক্রান্ত তথ্যে অথবা মানবিক সহায়তার আবেদন করতে বার্তা লিখুন।
      </p>

      {successMessage ? (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-xl border border-[#078747]/30 bg-[#078747]/10 p-4 text-sm font-semibold text-[#032D23]"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#078747]" aria-hidden="true" />
          <span>{successMessage}</span>
        </div>
      ) : null}

      <form
        aria-labelledby={formHeadingId}
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-6 space-y-4"
      >
        <div>
          <label htmlFor={nameId} className="mb-1.5 block text-sm font-bold text-[#202923]">
            আপনার নাম <span className="text-[#C62832]">*</span>
          </label>
          <input
            id={nameId}
            type="text"
            autoComplete="name"
            placeholder="আপনার পূর্ণ নাম লিখুন"
            aria-invalid={errors.name ? "true" : undefined}
            {...register("name")}
            className={cn(
              "min-h-[48px] w-full rounded-lg border bg-[#F8FAF8] px-4 py-2.5 text-base text-[#202923] focus:bg-white focus-visible:outline-2 focus-visible:outline-[#078747]",
              errors.name ? "border-[#C62832]" : "border-[#dce5df]",
            )}
          />
          {errors.name ? (
            <p role="alert" className="mt-1 text-xs font-semibold text-[#C62832]">
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={contactId} className="mb-1.5 block text-sm font-bold text-[#202923]">
            মোবাইল নম্বর অথবা ইমেইল <span className="text-[#C62832]">*</span>
          </label>
          <input
            id={contactId}
            type="text"
            placeholder="017XXXXXXXX অথবা name@example.com"
            aria-invalid={errors.mobileOrEmail ? "true" : undefined}
            {...register("mobileOrEmail")}
            className={cn(
              "min-h-[48px] w-full rounded-lg border bg-[#F8FAF8] px-4 py-2.5 text-base text-[#202923] focus:bg-white focus-visible:outline-2 focus-visible:outline-[#078747]",
              errors.mobileOrEmail ? "border-[#C62832]" : "border-[#dce5df]",
            )}
          />
          {errors.mobileOrEmail ? (
            <p role="alert" className="mt-1 text-xs font-semibold text-[#C62832]">
              {errors.mobileOrEmail.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={subjectId} className="mb-1.5 block text-sm font-bold text-[#202923]">
            বিষয় <span className="text-[#C62832]">*</span>
          </label>
          <input
            id={subjectId}
            type="text"
            placeholder="যেমন: স্বেচ্ছাসেবক হিসেবে যোগদান / অনুদান তথ্য"
            aria-invalid={errors.subject ? "true" : undefined}
            {...register("subject")}
            className={cn(
              "min-h-[48px] w-full rounded-lg border bg-[#F8FAF8] px-4 py-2.5 text-base text-[#202923] focus:bg-white focus-visible:outline-2 focus-visible:outline-[#078747]",
              errors.subject ? "border-[#C62832]" : "border-[#dce5df]",
            )}
          />
          {errors.subject ? (
            <p role="alert" className="mt-1 text-xs font-semibold text-[#C62832]">
              {errors.subject.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={messageId} className="mb-1.5 block text-sm font-bold text-[#202923]">
            বার্তা <span className="text-[#C62832]">*</span>
          </label>
          <textarea
            id={messageId}
            rows={4}
            placeholder="আপনার বিস্তারিত বার্তা লিখুন..."
            aria-invalid={errors.message ? "true" : undefined}
            {...register("message")}
            className={cn(
              "w-full rounded-lg border bg-[#F8FAF8] px-4 py-3 text-base text-[#202923] focus:bg-white focus-visible:outline-2 focus-visible:outline-[#078747]",
              errors.message ? "border-[#C62832]" : "border-[#dce5df]",
            )}
          />
          {errors.message ? (
            <p role="alert" className="mt-1 text-xs font-semibold text-[#C62832]">
              {errors.message.message}
            </p>
          ) : null}
        </div>

        {submitError ? (
          <div
            role="alert"
            className="rounded-xl border border-[#C62832]/30 bg-[#C62832]/8 p-3 text-xs font-semibold text-[#C62832]"
          >
            {submitError}
          </div>
        ) : null}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={mutation.isPending}
          className="w-full"
        >
          {mutation.isPending ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              <span>বার্তা পাঠানো হচ্ছে...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>বার্তা পাঠান</span>
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
