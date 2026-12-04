"use client";

import { useId } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useSubmitContactInquiry } from "@/hooks/use-public-data";
import { useUiStore } from "@/store/use-ui-store";
import {
  contactInquirySchema,
  type ContactInquiryInput,
} from "@/lib/validations/contact";
import { cn } from "@/lib/utils/cn";

export function ContactFormClient() {
  const formHeadingId = useId();
  const nameId = useId();
  const contactId = useId();
  const subjectId = useId();
  const messageId = useId();

  const successMessage = useUiStore((s) => s.contactSuccess);
  const submitError = useUiStore((s) => s.contactError);
  const setContactSuccess = useUiStore((s) => s.setContactSuccess);
  const setContactError = useUiStore((s) => s.setContactError);
  const resetContactStatus = useUiStore((s) => s.resetContactStatus);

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
    resetContactStatus();

    try {
      const res = await mutation.mutateAsync(values);
      setContactSuccess(res.message);
      reset();
    } catch (err) {
      setContactError(
        err instanceof Error
          ? err.message
          : "বার্তা পাঠাতে সমস্যা হয়েছে। অনুগ্রহ করে পরে আবার চেষ্টা করুন।",
      );
    }
  };

  return (
    <div className="rounded-[12px] border border-[#E7EBE7] bg-white p-6 sm:p-8">
      <h2 id={formHeadingId} className="text-[20px] font-semibold text-[#1F1F1F] sm:text-[24px]">
        সরাসরি বার্তা পাঠান
      </h2>
      <p className="mt-1.5 text-sm text-[#333333]">
        স্বেচ্ছাসেবক হিসেবে যুক্ত হতে, অনুদান সংক্রান্ত তথ্যে অথবা মানবিক সহায়তার আবেদন করতে বার্তা লিখুন।
      </p>

      {successMessage ? (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-[10px] border border-[#028D47]/30 bg-[#F8F9F7] p-4 text-sm font-medium text-[#1F1F1F]"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#028D47]" aria-hidden="true" />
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
          <label htmlFor={nameId} className="mb-1.5 block text-sm font-semibold text-[#1F1F1F]">
            আপনার নাম <span className="text-[#780107]">*</span>
          </label>
          <input
            id={nameId}
            type="text"
            autoComplete="name"
            placeholder="আপনার পূর্ণ নাম লিখুন"
            aria-invalid={errors.name ? "true" : undefined}
            {...register("name")}
            className={cn(
              "min-h-[48px] w-full rounded-[10px] border bg-white px-4 py-2.5 text-base text-[#1F1F1F] focus-visible:outline-2 focus-visible:outline-[#780107]",
              errors.name ? "border-[#780107]" : "border-[#E7EBE7]",
            )}
          />
          {errors.name ? (
            <p role="alert" className="mt-1 text-xs font-semibold text-[#780107]">
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={contactId} className="mb-1.5 block text-sm font-semibold text-[#1F1F1F]">
            মোবাইল নম্বর অথবা ইমেইল <span className="text-[#780107]">*</span>
          </label>
          <input
            id={contactId}
            type="text"
            placeholder="017XXXXXXXX অথবা name@example.com"
            aria-invalid={errors.mobileOrEmail ? "true" : undefined}
            {...register("mobileOrEmail")}
            className={cn(
              "min-h-[48px] w-full rounded-[10px] border bg-white px-4 py-2.5 text-base text-[#1F1F1F] focus-visible:outline-2 focus-visible:outline-[#780107]",
              errors.mobileOrEmail ? "border-[#780107]" : "border-[#E7EBE7]",
            )}
          />
          {errors.mobileOrEmail ? (
            <p role="alert" className="mt-1 text-xs font-semibold text-[#780107]">
              {errors.mobileOrEmail.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={subjectId} className="mb-1.5 block text-sm font-semibold text-[#1F1F1F]">
            বিষয় <span className="text-[#780107]">*</span>
          </label>
          <input
            id={subjectId}
            type="text"
            placeholder="যেমন: স্বেচ্ছাসেবক হিসেবে যোগদান / অনুদান তথ্য"
            aria-invalid={errors.subject ? "true" : undefined}
            {...register("subject")}
            className={cn(
              "min-h-[48px] w-full rounded-[10px] border bg-white px-4 py-2.5 text-base text-[#1F1F1F] focus-visible:outline-2 focus-visible:outline-[#780107]",
              errors.subject ? "border-[#780107]" : "border-[#E7EBE7]",
            )}
          />
          {errors.subject ? (
            <p role="alert" className="mt-1 text-xs font-semibold text-[#780107]">
              {errors.subject.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={messageId} className="mb-1.5 block text-sm font-semibold text-[#1F1F1F]">
            বার্তা <span className="text-[#780107]">*</span>
          </label>
          <textarea
            id={messageId}
            rows={4}
            placeholder="আপনার বিস্তারিত বার্তা লিখুন..."
            aria-invalid={errors.message ? "true" : undefined}
            {...register("message")}
            className={cn(
              "w-full rounded-[10px] border bg-white px-4 py-3 text-base text-[#1F1F1F] focus-visible:outline-2 focus-visible:outline-[#780107]",
              errors.message ? "border-[#780107]" : "border-[#E7EBE7]",
            )}
          />
          {errors.message ? (
            <p role="alert" className="mt-1 text-xs font-semibold text-[#780107]">
              {errors.message.message}
            </p>
          ) : null}
        </div>

        {submitError ? (
          <div
            role="alert"
            className="rounded-[10px] border border-[#780107]/30 bg-[#F8F9F7] p-3 text-xs font-semibold text-[#780107]"
          >
            {submitError}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={mutation.isPending}
          className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-[#780107] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5D0105] disabled:cursor-not-allowed disabled:opacity-55 sm:text-base"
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
        </button>
      </form>
    </div>
  );
}
