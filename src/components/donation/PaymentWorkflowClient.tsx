"use client";

import { useEffect, useId, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, Controller, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Loader2,
  Lock,
  Send,
} from "lucide-react";
import type { DonationFund, PaymentMethod } from "@/types/api";
import {
  useDonationFunds,
  usePaymentMethodDetail,
  usePaymentMethods,
  useSubmitDonation,
} from "@/hooks/use-public-data";
import { useHasMounted } from "@/hooks/use-has-mounted";
import {
  donationSubmissionSchema,
  type DonationSubmissionInput,
  type DonationSubmissionValues,
} from "@/lib/validations/donation";
import {
  maskMobileNumber,
  useDonationStore,
} from "@/store/use-donation-store";
import { formatBdt } from "@/lib/utils/format";
import { Button } from "@/components/ui/Button";
import { DonationFundSelector } from "./DonationFundSelector";
import { PaymentMethodCard } from "./PaymentMethodCard";
import { PaymentInstructionPanel } from "./PaymentInstructionPanel";
import { LoadingSkeleton } from "@/components/ui/LoadingSkeleton";
import { ErrorState } from "@/components/ui/ErrorState";
import { EmptyState } from "@/components/ui/EmptyState";
import { cn } from "@/lib/utils/cn";

interface PaymentWorkflowClientProps {
  initialFunds: DonationFund[];
}

export function PaymentWorkflowClient({ initialFunds }: PaymentWorkflowClientProps) {
  const router = useRouter();
  const hasMounted = useHasMounted();

  const storedDraft = useDonationStore((s) => s.draft);
  const selectedMethodId = useDonationStore((s) => s.selectedMethodId);
  const submitError = useDonationStore((s) => s.submitError);
  const setSelectedMethodId = useDonationStore((s) => s.setSelectedMethodId);
  const setSubmitError = useDonationStore((s) => s.setSubmitError);
  const setReceipt = useDonationStore((s) => s.setReceipt);
  const resetFlow = useDonationStore((s) => s.resetFlow);

  const draft = hasMounted ? storedDraft : null;
  const activeSelectedId = hasMounted ? selectedMethodId : null;

  const formId = useId();
  const fundId = useId();
  const donorNameId = useId();
  const mobileId = useId();
  const amountId = useId();
  const senderId = useId();
  const trxId = useId();
  const noteId = useId();

  const { data: queriedFunds } = useDonationFunds();
  const funds = useMemo(
    () => (queriedFunds && queriedFunds.length > 0 ? queriedFunds : initialFunds) ?? [],
    [queriedFunds, initialFunds],
  );

  const {
    data: paymentMethods,
    isLoading: methodsLoading,
    isError: methodsError,
    refetch: refetchMethods,
  } = usePaymentMethods();

  const selectedMethod = useMemo(() => {
    if (!paymentMethods || paymentMethods.length === 0) return null;
    if (activeSelectedId) {
      return paymentMethods.find((m) => m.id === activeSelectedId) ?? paymentMethods[0];
    }
    return paymentMethods[0];
  }, [paymentMethods, activeSelectedId]);

  const { data: detailedMethod } = usePaymentMethodDetail(selectedMethod?.id);
  const activeMethod = detailedMethod ?? selectedMethod;

  const submitMutation = useSubmitDonation();

  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<DonationSubmissionInput, unknown, DonationSubmissionValues>({
    resolver: zodResolver(donationSubmissionSchema),
    mode: "onTouched",
    defaultValues: {
      donationFundId: initialFunds[0]?.id ?? "",
      donorName: "",
      mobileNumber: "",
      amount: "",
      paymentMethodId: "",
      senderNumber: "",
      transactionId: "",
      note: "",
    },
  });

  useEffect(() => {
    if (draft) {
      setValue("donationFundId", draft.donationFundId);
      setValue("mobileNumber", draft.mobileNumber);
      setValue("amount", String(draft.amount));
    }
  }, [draft, setValue]);

  useEffect(() => {
    if (selectedMethod) {
      setValue("paymentMethodId", selectedMethod.id);
    }
  }, [selectedMethod, setValue]);

  const handleSelectMethod = (method: PaymentMethod) => {
    setSelectedMethodId(method.id);
    setValue("paymentMethodId", method.id, { shouldValidate: true });
  };

  const [currentFundId, currentAmount, currentMobile] = useWatch({
    control,
    name: ["donationFundId", "amount", "mobileNumber"],
  });
  const selectedFundObj = funds.find((f) => f.id === currentFundId);
  const hasDraft = Boolean(draft);
  const draftFundTitle = draft?.donationFundTitle ?? "";

  const onSubmit = async (parsed: DonationSubmissionValues) => {
    if (submitMutation.isPending || !activeMethod) return;
    setSubmitError(null);

    try {
      const response = await submitMutation.mutateAsync({
        donationFundId: parsed.donationFundId,
        donorName: parsed.donorName || undefined,
        mobileNumber: parsed.mobileNumber,
        amount: parsed.amount,
        paymentMethodId: activeMethod.id,
        paymentMethodCode: activeMethod.code,
        senderNumber: parsed.senderNumber,
        transactionId: parsed.transactionId,
        note: parsed.note || undefined,
      });

      setReceipt({
        ...response,
        donationFundTitle:
          response.donationFundTitle ??
          selectedFundObj?.title ??
          (draftFundTitle || "সাধারণ অনুদান তহবিল"),
        paymentMethodName:
          response.paymentMethodName ?? activeMethod.displayNameBn ?? activeMethod.name,
        donorName: parsed.donorName || undefined,
        mobileNumberMasked: maskMobileNumber(parsed.mobileNumber),
      });
      resetFlow();
      router.push("/donate/success");
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "অনুদান জমা দিতে সমস্যা হয়েছে। অনুগ্রহ করে পুনরায় চেষ্টা করুন।",
      );
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left: Payment Methods & Instructions */}
      <div className="space-y-6 lg:col-span-7">
        {/* Step Progress Bar */}
        <nav
          aria-label="অনুদান ধাপসমূহ"
          className="rounded-2xl border border-[#E5DED9] bg-white p-4 shadow-xs"
        >
          <ol className="grid grid-cols-3 gap-2 text-center text-xs font-semibold sm:text-sm">
            <li className="rounded-lg bg-[#038D48]/10 px-2 py-2 text-[#038D48]">
              ১. তহবিল নির্বাচন
            </li>
            <li
              aria-current="step"
              className="rounded-lg bg-[#790208] px-2 py-2 text-white"
            >
              ২. পেমেন্ট ও তথ্য জমা
            </li>
            <li className="rounded-lg bg-[#F8F5F2] px-2 py-2 text-[#665B5C]">
              ৩. যাচাইকরণ অপেক্ষমাণ
            </li>
          </ol>
        </nav>

        {/* Summary of Selected Donation */}
        <div className="rounded-xl border border-[#790208]/20 bg-white p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#665B5C]">নির্বাচিত তহবিল</p>
              <p className="mt-0.5 text-base font-extrabold text-[#58030B]">
                {selectedFundObj?.title ?? (draftFundTitle || "তহবিল নির্বাচন করুন")}
              </p>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-xs font-semibold text-[#665B5C]">অনুদানের পরিমাণ</p>
              <p className="mt-0.5 text-xl font-extrabold text-[#038D48]">
                {Number(currentAmount) > 0 ? formatBdt(Number(currentAmount)) : "—"}
              </p>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5DED9] pt-3 text-xs text-[#1F1718]">
            <span>
              মোবাইল:{" "}
              <strong>{currentMobile ? maskMobileNumber(currentMobile) : "উল্লেখ নেই"}</strong>
            </span>
            <Link
              href="/donate"
              className="inline-flex items-center gap-1 font-bold text-[#790208] hover:text-[#58030B]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{hasDraft ? "তথ্য পরিবর্তন করুন" : "ধাপ ১-এ ফিরুন"}</span>
            </Link>
          </div>
        </div>

        {/* Payment Method Selection */}
        <section aria-label="পেমেন্ট মাধ্যম নির্বাচন">
          <h2 className="text-lg font-extrabold text-[#58030B] sm:text-xl">
            পেমেন্ট মাধ্যম নির্বাচন করুন
          </h2>
          <p className="mt-1 text-sm text-[#665B5C]">
            নিচের যেকোনো একটি মাধ্যম নির্বাচন করে নির্ধারিত নম্বরে অর্থ পাঠান।
          </p>

          <div className="mt-4">
            {methodsLoading ? (
              <LoadingSkeleton variant="stats" />
            ) : methodsError ? (
              <ErrorState
                title="পেমেন্ট মাধ্যম লোড করা যায়নি"
                onRetry={() => {
                  void refetchMethods();
                }}
              />
            ) : !paymentMethods || paymentMethods.length === 0 ? (
              <EmptyState title="কোনো সক্রিয় পেমেন্ট মাধ্যম পাওয়া যায়নি" />
            ) : (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {paymentMethods.map((method) => (
                  <PaymentMethodCard
                    key={method.id}
                    method={method}
                    selected={activeMethod?.id === method.id}
                    onSelect={handleSelectMethod}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Payment Instructions */}
        {activeMethod ? <PaymentInstructionPanel method={activeMethod} /> : null}
      </div>

      {/* Right: Step 3 Manual Donation Submission Form */}
      <div className="lg:col-span-5">
        <div className="sticky top-24 rounded-2xl border border-[#E5DED9] bg-white p-5 shadow-sm sm:p-7">
          <div className="border-b border-[#E5DED9] pb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#038D48]/10 px-3 py-1 text-xs font-semibold text-[#790208]">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              ধাপ ৩ — পেমেন্ট তথ্য নিশ্চিতকরণ
            </span>
            <h2 id={formId} className="mt-2.5 text-xl font-extrabold text-[#58030B]">
              ট্রানজেকশন তথ্য জমা দিন
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#665B5C] sm:text-sm">
              টাকা পাঠানোর পর আপনার প্রেরক নম্বর ও Transaction ID (TrxID) দিয়ে ফর্মটি জমা দিন।
            </p>
          </div>

          <form
            aria-labelledby={formId}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="mt-5 space-y-4"
          >
            {/* Fund */}
            <div>
              <label htmlFor={fundId} className="mb-1.5 block text-sm font-bold text-[#1F1718]">
                অনুদান তহবিল <span className="text-[#790208]">*</span>
              </label>
              <Controller
                control={control}
                name="donationFundId"
                render={({ field }) => (
                  <DonationFundSelector
                    id={fundId}
                    name={field.name}
                    funds={funds}
                    value={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    hasError={Boolean(errors.donationFundId)}
                    describedBy={errors.donationFundId ? `${fundId}-error` : undefined}
                  />
                )}
              />
              {errors.donationFundId ? (
                <p id={`${fundId}-error`} role="alert" className="mt-1 text-xs font-semibold text-[#790208]">
                  {errors.donationFundId.message}
                </p>
              ) : null}
            </div>

            {/* Donor Name (Optional) */}
            <div>
              <label htmlFor={donorNameId} className="mb-1.5 block text-sm font-bold text-[#1F1718]">
                দাতার নাম <span className="text-xs font-normal text-[#665B5C]">(ঐচ্ছিক)</span>
              </label>
              <input
                id={donorNameId}
                type="text"
                autoComplete="name"
                placeholder="আপনার পূর্ণ নাম (প্রকাশে অনিচ্ছুক হলে খালি রাখুন)"
                {...register("donorName")}
                className="min-h-[46px] w-full rounded-lg border border-[#E5DED9] bg-[#F8F5F2] px-3.5 py-2.5 text-base text-[#1F1718] focus:bg-white focus-visible:outline-2 focus-visible:outline-[#038D48]"
              />
            </div>

            {/* Mobile & Amount */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={mobileId} className="mb-1.5 block text-sm font-bold text-[#1F1718]">
                  যোগাযোগ মোবাইল <span className="text-[#790208]">*</span>
                </label>
                <input
                  id={mobileId}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="017XXXXXXXX"
                  aria-invalid={errors.mobileNumber ? "true" : undefined}
                  {...register("mobileNumber")}
                  className={cn(
                    "min-h-[46px] w-full rounded-lg border bg-[#F8F5F2] px-3.5 py-2.5 text-base text-[#1F1718] focus:bg-white focus-visible:outline-2 focus-visible:outline-[#038D48]",
                    errors.mobileNumber ? "border-[#790208]" : "border-[#E5DED9]",
                  )}
                />
                {errors.mobileNumber ? (
                  <p role="alert" className="mt-1 text-xs font-semibold text-[#790208]">
                    {errors.mobileNumber.message}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor={amountId} className="mb-1.5 block text-sm font-bold text-[#1F1718]">
                  পরিমাণ (৳) <span className="text-[#790208]">*</span>
                </label>
                <input
                  id={amountId}
                  type="text"
                  inputMode="numeric"
                  placeholder="1000"
                  aria-invalid={errors.amount ? "true" : undefined}
                  {...register("amount")}
                  className={cn(
                    "min-h-[46px] w-full rounded-lg border bg-[#F8F5F2] px-3.5 py-2.5 text-base text-[#1F1718] focus:bg-white focus-visible:outline-2 focus-visible:outline-[#038D48]",
                    errors.amount ? "border-[#790208]" : "border-[#E5DED9]",
                  )}
                />
                {errors.amount ? (
                  <p role="alert" className="mt-1 text-xs font-semibold text-[#790208]">
                    {errors.amount.message}
                  </p>
                ) : null}
              </div>
            </div>

            {/* Sender Account / Mobile */}
            <div>
              <label htmlFor={senderId} className="mb-1.5 block text-sm font-bold text-[#1F1718]">
                যে নম্বর/অ্যাকাউন্ট থেকে টাকা পাঠিয়েছেন <span className="text-[#790208]">*</span>
              </label>
              <input
                id={senderId}
                type="text"
                inputMode="text"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                placeholder="যেমন: 017XXXXXXXX বা ব্যাংক অ্যাকাউন্ট নম্বর"
                aria-invalid={errors.senderNumber ? "true" : undefined}
                {...register("senderNumber")}
                className={cn(
                  "min-h-[46px] w-full rounded-lg border bg-[#F8F5F2] px-3.5 py-2.5 text-base text-[#1F1718] focus:bg-white focus-visible:outline-2 focus-visible:outline-[#038D48]",
                  errors.senderNumber ? "border-[#790208]" : "border-[#E5DED9]",
                )}
              />
              {errors.senderNumber ? (
                <p role="alert" className="mt-1 text-xs font-semibold text-[#790208]">
                  {errors.senderNumber.message}
                </p>
              ) : null}
            </div>

            {/* Transaction ID */}
            <div>
              <label htmlFor={trxId} className="mb-1.5 block text-sm font-bold text-[#1F1718]">
                ট্রানজেকশন আইডি (Transaction ID / TrxID) <span className="text-[#790208]">*</span>
              </label>
              <input
                id={trxId}
                type="text"
                autoCorrect="off"
                autoCapitalize="characters"
                spellCheck={false}
                placeholder="যেমন: BGH7X92KLP"
                aria-invalid={errors.transactionId ? "true" : undefined}
                {...register("transactionId")}
                className={cn(
                  "min-h-[46px] w-full rounded-lg border bg-[#F8F5F2] px-3.5 py-2.5 font-mono text-base text-[#1F1718] focus:bg-white focus-visible:outline-2 focus-visible:outline-[#038D48]",
                  errors.transactionId ? "border-[#790208]" : "border-[#E5DED9]",
                )}
              />
              {errors.transactionId ? (
                <p role="alert" className="mt-1 text-xs font-semibold text-[#790208]">
                  {errors.transactionId.message}
                </p>
              ) : null}
            </div>

            {/* Note */}
            <div>
              <label htmlFor={noteId} className="mb-1.5 block text-sm font-bold text-[#1F1718]">
                মন্তব্য <span className="text-xs font-normal text-[#665B5C]">(ঐচ্ছিক)</span>
              </label>
              <textarea
                id={noteId}
                rows={2}
                placeholder="কোনো বিশেষ নির্দেশনা থাকলে লিখুন"
                {...register("note")}
                className="w-full rounded-lg border border-[#E5DED9] bg-[#F8F5F2] px-3.5 py-2.5 text-sm text-[#1F1718] focus:bg-white focus-visible:outline-2 focus-visible:outline-[#038D48]"
              />
            </div>

            {submitError ? (
              <div
                role="alert"
                className="rounded-xl border border-[#790208]/30 bg-[#790208]/8 p-3.5 text-xs font-semibold text-[#790208]"
              >
                {submitError}
              </div>
            ) : null}

            <div className="flex items-start gap-2 rounded-xl bg-[#F8F5F2] p-3 text-xs text-[#665B5C]">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#038D48]" aria-hidden="true" />
              <span>
                জমা দেওয়ার পর আপনার অনুদানটি প্রশাসনিক যাচাইয়ের জন্য অপেক্ষমাণ (Pending) অবস্থায় থাকবে।
              </span>
            </div>

            <Button
              type="submit"
              variant="green"
              size="lg"
              disabled={submitMutation.isPending || !activeMethod}
              className="w-full"
            >
              {submitMutation.isPending ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                  <span>অনুদান তথ্য জমা হচ্ছে...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>অনুদান নিশ্চিত করুন</span>
                </>
              )}
            </Button>

            <p className="flex items-center justify-center gap-1.5 text-xs text-[#665B5C]">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#038D48]" aria-hidden="true" />
              <span>পেমেন্ট মাধ্যম: {activeMethod?.displayNameBn ?? activeMethod?.name ?? "নির্বাচন করুন"}</span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
