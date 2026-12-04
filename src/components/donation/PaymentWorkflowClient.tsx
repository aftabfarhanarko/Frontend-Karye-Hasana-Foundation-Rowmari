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

const fieldClass =
  "min-h-[44px] w-full rounded-[10px] border border-[#E7EBE7] bg-white px-3.5 py-2 text-[14px] text-[#1F1F1F] placeholder:text-[#68736D]/70 transition-colors focus:border-[#780107] focus:outline-none focus:ring-2 focus:ring-[#780107]/12";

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
    <div className="space-y-6">
      {/* Minimal Step Progress Indicator */}
      <nav aria-label="অনুদান ধাপসমূহ" className="border-b border-[#E7EBE7] pb-4">
        <ol className="grid grid-cols-3 gap-2 text-[12px] sm:text-[13px]">
          <li className="flex items-center gap-2 font-medium text-[#028D47]">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#028D47]/12 text-[11px] font-semibold text-[#028D47]">
              ১
            </span>
            <span className="truncate">তহবিল নির্বাচন</span>
          </li>
          <li aria-current="step" className="flex items-center gap-2 font-semibold text-[#780107]">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#780107] text-[11px] font-semibold text-white">
              ২
            </span>
            <span className="truncate">পেমেন্ট ও তথ্য জমা</span>
          </li>
          <li className="flex items-center gap-2 font-medium text-[#68736D]">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#E7EBE7] bg-[#F8F9F7] text-[11px] font-semibold text-[#68736D]">
              ৩
            </span>
            <span className="truncate">রশিদ ও যাচাই</span>
          </li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Step 1 — Choose Payment Method & Send Money */}
        <div className="space-y-6 lg:col-span-6">
          {/* Compact Summary Strip */}
          <div className="rounded-[12px] border border-[#E7EBE7] bg-[#F8F9F7] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[11.5px] font-medium text-[#68736D]">নির্বাচিত তহবিল</p>
                <p className="mt-0.5 text-[15px] font-semibold text-[#1F1F1F]">
                  {selectedFundObj?.title ?? (draftFundTitle || "তহবিল নির্বাচন করুন")}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-[11.5px] font-medium text-[#68736D]">অনুদানের পরিমাণ</p>
                <p className="mt-0.5 text-[20px] font-semibold tabular-nums text-[#780107]">
                  {Number(currentAmount) > 0 ? formatBdt(Number(currentAmount)) : "—"}
                </p>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E7EBE7] pt-3 text-[12px] text-[#333333]">
              <span>
                মোবাইল:{" "}
                <strong className="font-semibold">
                  {currentMobile ? maskMobileNumber(currentMobile) : "উল্লেখ নেই"}
                </strong>
              </span>
              <Link
                href="/donate"
                className="inline-flex items-center gap-1 font-semibold text-[#028D47] hover:underline"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{hasDraft ? "তথ্য পরিবর্তন করুন" : "ধাপ ১-এ ফিরুন"}</span>
              </Link>
            </div>
          </div>

          {/* Payment Method Selector */}
          <section aria-label="পেমেন্ট মাধ্যম নির্বাচন" className="space-y-3">
            <div>
              <p className="font-en text-[11px] font-semibold uppercase tracking-[0.12em] text-[#780107]">
                01 • CHOOSE METHOD
              </p>
              <h2 className="mt-0.5 text-[18px] font-semibold text-[#1F1F1F]">
                পেমেন্ট মাধ্যম নির্বাচন করুন
              </h2>
              <p className="mt-0.5 text-[13px] text-[#68736D]">
                যেকোনো একটি মাধ্যম বেছে নিয়ে প্রদর্শিত নম্বরে অনুদান পাঠান।
              </p>
            </div>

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
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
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
          </section>

          {/* Payment Instructions */}
          {activeMethod ? <PaymentInstructionPanel method={activeMethod} /> : null}
        </div>

        {/* Right: Step 2 — Submit Transaction Reference */}
        <div className="lg:col-span-6">
          <div className="sticky top-24 rounded-[12px] border border-[#E7EBE7] bg-white p-5 sm:p-6">
            <div className="border-b border-[#E7EBE7] pb-4">
              <p className="font-en text-[11px] font-semibold uppercase tracking-[0.12em] text-[#028D47]">
                02 • CONFIRM TRANSACTION
              </p>
              <h2 id={formId} className="mt-0.5 text-[19px] font-semibold text-[#1F1F1F]">
                ট্রানজেকশন তথ্য জমা দিন
              </h2>
              <p className="mt-1 text-[13px] leading-relaxed text-[#68736D]">
                অর্থ পাঠানোর পর প্রেরক নম্বর ও Transaction ID (TrxID) লিখে নিশ্চিত করুন।
              </p>
            </div>

            <form
              aria-labelledby={formId}
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="mt-5 space-y-4"
            >
              {/* Primary Transaction Info First for Faster Entry */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={senderId} className="mb-1.5 block text-[12.5px] font-semibold text-[#1F1F1F]">
                    প্রেরকের নম্বর / অ্যাকাউন্ট <span className="text-[#780107]">*</span>
                  </label>
                  <input
                    id={senderId}
                    type="text"
                    inputMode="text"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    placeholder="017XXXXXXXX"
                    aria-invalid={errors.senderNumber ? "true" : undefined}
                    {...register("senderNumber")}
                    className={cn(fieldClass, errors.senderNumber && "border-[#780107]")}
                  />
                  {errors.senderNumber ? (
                    <p role="alert" className="mt-1 text-[11.5px] font-medium text-[#780107]">
                      {errors.senderNumber.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor={trxId} className="mb-1.5 block text-[12.5px] font-semibold text-[#1F1F1F]">
                    ট্রানজেকশন আইডি (TrxID) <span className="text-[#780107]">*</span>
                  </label>
                  <input
                    id={trxId}
                    type="text"
                    autoCorrect="off"
                    autoCapitalize="characters"
                    spellCheck={false}
                    placeholder="BGH7X92KLP"
                    aria-invalid={errors.transactionId ? "true" : undefined}
                    {...register("transactionId")}
                    className={cn(fieldClass, "font-mono", errors.transactionId && "border-[#780107]")}
                  />
                  {errors.transactionId ? (
                    <p role="alert" className="mt-1 text-[11.5px] font-medium text-[#780107]">
                      {errors.transactionId.message}
                    </p>
                  ) : null}
                </div>
              </div>

              {/* Fund */}
              <div>
                <label htmlFor={fundId} className="mb-1.5 block text-[12.5px] font-semibold text-[#1F1F1F]">
                  অনুদান তহবিল <span className="text-[#780107]">*</span>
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
                  <p id={`${fundId}-error`} role="alert" className="mt-1 text-[11.5px] font-medium text-[#780107]">
                    {errors.donationFundId.message}
                  </p>
                ) : null}
              </div>

              {/* Mobile & Amount */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={mobileId} className="mb-1.5 block text-[12.5px] font-semibold text-[#1F1F1F]">
                    যোগাযোগ মোবাইল <span className="text-[#780107]">*</span>
                  </label>
                  <input
                    id={mobileId}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="017XXXXXXXX"
                    aria-invalid={errors.mobileNumber ? "true" : undefined}
                    {...register("mobileNumber")}
                    className={cn(fieldClass, errors.mobileNumber && "border-[#780107]")}
                  />
                  {errors.mobileNumber ? (
                    <p role="alert" className="mt-1 text-[11.5px] font-medium text-[#780107]">
                      {errors.mobileNumber.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor={amountId} className="mb-1.5 block text-[12.5px] font-semibold text-[#1F1F1F]">
                    পরিমাণ (৳) <span className="text-[#780107]">*</span>
                  </label>
                  <input
                    id={amountId}
                    type="text"
                    inputMode="numeric"
                    placeholder="1000"
                    aria-invalid={errors.amount ? "true" : undefined}
                    {...register("amount")}
                    className={cn(fieldClass, errors.amount && "border-[#780107]")}
                  />
                  {errors.amount ? (
                    <p role="alert" className="mt-1 text-[11.5px] font-medium text-[#780107]">
                      {errors.amount.message}
                    </p>
                  ) : null}
                </div>
              </div>

              {/* Optional Name & Note */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={donorNameId} className="mb-1.5 block text-[12.5px] font-semibold text-[#1F1F1F]">
                    দাতার নাম <span className="font-normal text-[#68736D]">(ঐচ্ছিক)</span>
                  </label>
                  <input
                    id={donorNameId}
                    type="text"
                    autoComplete="name"
                    placeholder="আপনার নাম"
                    {...register("donorName")}
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label htmlFor={noteId} className="mb-1.5 block text-[12.5px] font-semibold text-[#1F1F1F]">
                    মন্তব্য <span className="font-normal text-[#68736D]">(ঐচ্ছিক)</span>
                  </label>
                  <input
                    id={noteId}
                    type="text"
                    placeholder="সংক্ষিপ্ত নোট"
                    {...register("note")}
                    className={fieldClass}
                  />
                </div>
              </div>

              {submitError ? (
                <div
                  role="alert"
                  className="rounded-[10px] border border-[#780107]/25 bg-[#780107]/[0.06] p-3 text-[12.5px] font-semibold text-[#780107]"
                >
                  {submitError}
                </div>
              ) : null}

              <div className="flex items-start gap-2 rounded-[10px] border border-[#E7EBE7] bg-[#F8F9F7] px-3.5 py-2.5 text-[12px] text-[#68736D]">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#028D47]" aria-hidden="true" />
                <span>
                  তথ্য জমা দেওয়ার পর আপনার অনুদানটি প্রশাসনিক যাচাইয়ের জন্য অপেক্ষমাণ (Pending) থাকবে।
                </span>
              </div>

              <button
                type="submit"
                disabled={submitMutation.isPending || !activeMethod}
                className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-[#780107] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#5D0105] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitMutation.isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>অনুদান তথ্য জমা হচ্ছে...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>অনুদান নিশ্চিত করুন</span>
                  </>
                )}
              </button>

              <p className="flex items-center justify-center gap-1.5 text-[12px] text-[#68736D]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#028D47]" aria-hidden="true" />
                <span>
                  নির্বাচিত মাধ্যম: {activeMethod?.displayNameBn ?? activeMethod?.name ?? "নির্বাচন করুন"}
                </span>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
