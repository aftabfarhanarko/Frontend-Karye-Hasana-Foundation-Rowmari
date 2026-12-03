"use client";

import { useEffect, useId, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useForm, Controller, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Info, ShieldCheck } from "lucide-react";
import type { DonationFund } from "@/types/api";
import { PRESET_DONATION_AMOUNTS } from "@/constants/site";
import { useDonationFunds } from "@/hooks/use-public-data";
import { useHasMounted } from "@/hooks/use-has-mounted";
import {
  donationStepOneSchema,
  type DonationStepOneInput,
  type DonationStepOneValues,
} from "@/lib/validations/donation";
import { useDonationStore } from "@/store/use-donation-store";
import { formatBdt } from "@/lib/utils/format";
import { Button } from "@/components/ui/Button";
import { DonationFundSelector } from "./DonationFundSelector";
import { ErrorState } from "@/components/ui/ErrorState";
import { LoadingSkeleton } from "@/components/ui/LoadingSkeleton";
import { cn } from "@/lib/utils/cn";

interface DonationFormProps {
  initialFunds?: DonationFund[];
  defaultFundId?: string;
  variant?: "homepage" | "standalone";
}

export function DonationForm({
  initialFunds,
  defaultFundId,
  variant = "homepage",
}: DonationFormProps) {
  const router = useRouter();
  const hasMounted = useHasMounted();
  const headingId = useId();
  const fundFieldId = useId();
  const mobileFieldId = useId();
  const amountFieldId = useId();

  const draft = useDonationStore((s) => s.draft);
  const setDraft = useDonationStore((s) => s.setDraft);

  const {
    data: queriedFunds,
    isLoading,
    isError,
    refetch,
  } = useDonationFunds();

  const funds = useMemo(
    () => (queriedFunds && queriedFunds.length > 0 ? queriedFunds : initialFunds) ?? [],
    [queriedFunds, initialFunds],
  );

  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<DonationStepOneInput, unknown, DonationStepOneValues>({
    resolver: zodResolver(donationStepOneSchema),
    mode: "onTouched",
    defaultValues: {
      donationFundId: defaultFundId ?? "",
      mobileNumber: "",
      amount: "",
    },
  });

  useEffect(() => {
    if (defaultFundId) {
      setValue("donationFundId", defaultFundId);
      return;
    }
    if (hasMounted && draft) {
      setValue("donationFundId", draft.donationFundId);
      setValue("mobileNumber", draft.mobileNumber);
      setValue("amount", String(draft.amount));
    } else if (funds.length > 0) {
      setValue("donationFundId", funds[0].id);
    }
  }, [defaultFundId, draft, funds, hasMounted, setValue]);

  const currentAmount = useWatch({ control, name: "amount" });

  const onSubmit = (parsed: DonationStepOneValues) => {
    const selectedFund = funds.find((f) => f.id === parsed.donationFundId);

    setDraft({
      donationFundId: parsed.donationFundId,
      donationFundTitle: selectedFund?.title ?? "সাধারণ অনুদান তহবিল",
      donationFundSlug: selectedFund?.slug,
      mobileNumber: parsed.mobileNumber,
      amount: parsed.amount,
      createdAt: new Date().toISOString(),
    });

    router.push("/donate/payment");
  };

  if (isLoading && funds.length === 0) {
    return <LoadingSkeleton variant="form" />;
  }

  if (isError && funds.length === 0) {
    return (
      <ErrorState
        title="তহবিলের তালিকা লোড করা যায়নি"
        onRetry={() => {
          void refetch();
        }}
      />
    );
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-[#E5DED9] border-t-4 border-t-[#790208] bg-white p-6 shadow-sm sm:p-8",
        variant === "standalone" ? "mx-auto max-w-2xl" : "",
      )}
    >
      <div className="relative z-10">
        <div className="border-b border-[#E5DED9] pb-4 text-center">
          <span className="inline-flex rounded-md bg-[#038D48]/10 px-3 py-1 text-xs font-bold text-[#038D48]">
            মানবিক সহায়তা ও অনুদান
          </span>
          <h2
            id={headingId}
            className="mt-2.5 text-xl font-extrabold text-[#58030B] sm:text-2xl"
          >
            যেকোনো অনুদান প্রদান করুন
          </h2>
          <p className="mt-1 text-sm text-[#665B5C]">
            আপনার পছন্দের তহবিল নির্বাচন করে নিরাপদ ম্যানুয়াল পেমেন্ট প্রক্রিয়ায় এগিয়ে যান
          </p>
        </div>

        <form
          aria-labelledby={headingId}
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="mt-6 space-y-5"
        >
          {/* Fund Selector */}
          <div>
            <label
              htmlFor={fundFieldId}
              className="mb-1.5 block text-sm font-bold text-[#1F1718]"
            >
              তহবিল <span className="text-[#790208]" aria-hidden="true">*</span>
            </label>
            <Controller
              control={control}
              name="donationFundId"
              render={({ field }) => (
                <DonationFundSelector
                  id={fundFieldId}
                  name={field.name}
                  funds={funds}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  hasError={Boolean(errors.donationFundId)}
                  describedBy={errors.donationFundId ? `${fundFieldId}-error` : undefined}
                />
              )}
            />
            {errors.donationFundId ? (
              <p
                id={`${fundFieldId}-error`}
                role="alert"
                className="mt-1.5 text-xs font-semibold text-[#790208]"
              >
                {errors.donationFundId.message}
              </p>
            ) : null}
          </div>

          {/* Mobile Number */}
          <div>
            <label
              htmlFor={mobileFieldId}
              className="mb-1.5 flex items-center gap-1.5 text-sm font-bold text-[#1F1718]"
            >
              <span>মোবাইল নম্বর</span>
              <span className="text-[#790208]" aria-hidden="true">*</span>
              <span
                title="পেমেন্ট যাচাই ও রশিদ সংক্রান্ত যোগাযোগের জন্য"
                className="inline-flex text-[#038D48]"
              >
                <Info className="h-4 w-4" aria-hidden="true" />
              </span>
            </label>
            <input
              id={mobileFieldId}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              enterKeyHint="next"
              placeholder="017XXXXXXXX"
              aria-invalid={errors.mobileNumber ? "true" : undefined}
              aria-describedby={
                errors.mobileNumber
                  ? `${mobileFieldId}-error`
                  : `${mobileFieldId}-help`
              }
              {...register("mobileNumber")}
              className={cn(
                "min-h-[48px] w-full rounded-lg border bg-[#F8F5F2] px-4 py-3 text-base text-[#1F1718] placeholder:text-[#665B5C]/70 focus:bg-white focus-visible:outline-2 focus-visible:outline-[#790208]",
                errors.mobileNumber
                  ? "border-[#790208] ring-1 ring-[#790208]"
                  : "border-[#E5DED9]",
              )}
            />
            <p id={`${mobileFieldId}-help`} className="mt-1 text-xs text-[#665B5C]">
              রশিদ ও যাচাইয়ের জন্য সচল ১১ ডিজিটের মোবাইল নম্বর দিন।
            </p>
            {errors.mobileNumber ? (
              <p
                id={`${mobileFieldId}-error`}
                role="alert"
                className="mt-1 text-xs font-semibold text-[#790208]"
              >
                {errors.mobileNumber.message}
              </p>
            ) : null}
          </div>

          {/* Amount + Preset Chips */}
          <div>
            <label
              htmlFor={amountFieldId}
              className="mb-1.5 block text-sm font-bold text-[#1F1718]"
            >
              পরিমাণ (টাকা) <span className="text-[#790208]" aria-hidden="true">*</span>
            </label>
            <div className="mb-2.5 grid grid-cols-4 gap-2">
              {PRESET_DONATION_AMOUNTS.map((preset) => {
                const isSelected = String(currentAmount).trim() === String(preset);
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() =>
                      setValue("amount", String(preset), {
                        shouldValidate: true,
                        shouldTouch: true,
                      })
                    }
                    className={cn(
                      "min-h-[40px] rounded-lg border px-2 py-1.5 text-xs font-bold transition-colors sm:text-sm cursor-pointer",
                      isSelected
                        ? "border-[#038D48] bg-[#038D48] text-white"
                        : "border-[#E5DED9] bg-[#F8F5F2] text-[#1F1718] hover:border-[#038D48]/50 hover:bg-white",
                    )}
                  >
                    {formatBdt(preset)}
                  </button>
                );
              })}
            </div>
            <input
              id={amountFieldId}
              type="text"
              inputMode="numeric"
              enterKeyHint="done"
              placeholder="অনুদানের পরিমাণ লিখুন (যেমন: 1000)"
              aria-invalid={errors.amount ? "true" : undefined}
              aria-describedby={errors.amount ? `${amountFieldId}-error` : undefined}
              {...register("amount")}
              className={cn(
                "min-h-[48px] w-full rounded-lg border bg-[#F8F5F2] px-4 py-3 text-base text-[#1F1718] placeholder:text-[#665B5C]/70 focus:bg-white focus-visible:outline-2 focus-visible:outline-[#790208]",
                errors.amount
                  ? "border-[#790208] ring-1 ring-[#790208]"
                  : "border-[#E5DED9]",
              )}
            />
            {errors.amount ? (
              <p
                id={`${amountFieldId}-error`}
                role="alert"
                className="mt-1.5 text-xs font-semibold text-[#790208]"
              >
                {errors.amount.message}
              </p>
            ) : null}
          </div>

          <Button
            type="submit"
            variant="green"
            size="lg"
            disabled={isSubmitting || funds.length === 0}
            className="w-full text-base font-bold"
          >
            <span>পরবর্তী ধাপে যান</span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Button>

          <p className="flex items-center justify-center gap-2 text-center text-xs font-medium text-[#665B5C]">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#038D48]" aria-hidden="true" />
            <span>
              বিকাশ, নগদ, রকেট অথবা ব্যাংক ট্রান্সফারের মাধ্যমে শতভাগ নিরাপদ অনুদান
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}
