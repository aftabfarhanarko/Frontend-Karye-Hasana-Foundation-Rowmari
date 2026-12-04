"use client";

import { useEffect, useId, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, Controller, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Info } from "lucide-react";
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

  const { data: queriedFunds, isLoading, isError, refetch } = useDonationFunds();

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
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: {
      donationFundId: defaultFundId ?? "",
      mobileNumber: "",
      amount: "",
    },
  });

  // NOTE: first fund auto-select remove kora hoyeche -> placeholder "নির্বাচন করুন" dekhabe
  useEffect(() => {
    if (defaultFundId) {
      setValue("donationFundId", defaultFundId);
      return;
    }
    if (hasMounted && draft) {
      setValue("donationFundId", draft.donationFundId);
      setValue("mobileNumber", draft.mobileNumber);
      setValue("amount", String(draft.amount));
    }
  }, [defaultFundId, draft, hasMounted, setValue]);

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
        title="তহবিলের তালিকা লোড করা যায়নি"
        onRetry={() => {
          void refetch();
        }}
      />
    );
  }

  const isHomepage = variant === "homepage";

  const inputClassName = (hasError: boolean) =>
    cn(
      "min-h-[48px] w-full rounded-lg border bg-white px-4 py-3 text-base text-[#1E293B] placeholder:text-[#94A3B8] shadow-xs transition-colors focus-visible:outline-2 focus-visible:outline-[#009B55]",
      hasError ? "border-[#A50016] ring-1 ring-[#A50016]" : "border-transparent",
    );

  const labelClassName =
    "mb-1.5 flex items-center gap-1 text-sm font-bold text-[#1E293B] sm:text-base";

  const errorClassName =
    "mt-1.5 inline-block rounded-md bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#A50016] shadow-2xs";

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl bg-[#E8B95C] p-4 shadow-lg sm:p-6 lg:px-8 lg:py-7",
        variant === "standalone" ? "mx-auto max-w-2xl" : "",
      )}
    >
      {/* Subtle geometric pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 mix-blend-multiply"
        style={{
          backgroundImage: "url('/images/islamic-pattern-tile.jpg')",
          backgroundRepeat: "repeat",
          backgroundSize: "340px 340px",
        }}
      />

      <div className="relative z-10">
        <div className="text-center">
          <h2
            id={headingId}
            className="text-2xl font-extrabold text-[#0B3D2A] sm:text-[32px] sm:leading-tight"
          >
            আপনার অনুদান প্রদান করুন
          </h2>
          {!isHomepage ? (
            <p className="mt-1 text-xs font-medium text-[#1E293B]/80 sm:text-sm">
              তহবিল, মোবাইল/ইমেইল এবং পরিমাণ দিয়ে পরবর্তী পেমেন্ট ধাপে যান
            </p>
          ) : null}
        </div>

        <form
          aria-labelledby={headingId}
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="mt-4 space-y-3 sm:mt-6 sm:space-y-4"
        >
          <div
            className={cn(
              isHomepage
                ? "grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-4 lg:items-start"
                : "space-y-4 sm:space-y-5",
            )}
          >
            {/* Fund */}
            <div>
              <label htmlFor={fundFieldId} className={labelClassName}>
                তহবিল <span className="text-[#E11D2E]" aria-hidden="true">*</span>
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
                <p id={`${fundFieldId}-error`} role="alert" className={errorClassName}>
                  {errors.donationFundId.message}
                </p>
              ) : null}
            </div>

            {/* Mobile / Email */}
            <div>
              <label htmlFor={mobileFieldId} className={labelClassName}>
                <span>মোবাইল / ইমেইল</span>
                <span className="text-[#E11D2E]" aria-hidden="true">*</span>
                <span
                  title="পেমেন্ট যাচাই ও রশিদ সংক্রান্ত যোগাযোগের জন্য"
                  className="ml-0.5 inline-flex text-[#1E293B]"
                >
                  <Info className="h-4 w-4" aria-hidden="true" />
                </span>
              </label>
              <input
                id={mobileFieldId}
                type="text"
                inputMode="email"
                autoComplete="email"
                enterKeyHint="next"
                placeholder="মোবাইল নম্বর / ইমেইল লিখুন"
                aria-invalid={errors.mobileNumber ? "true" : undefined}
                aria-describedby={
                  errors.mobileNumber ? `${mobileFieldId}-error` : `${mobileFieldId}-help`
                }
                {...register("mobileNumber")}
                className={inputClassName(Boolean(errors.mobileNumber))}
              />
              {!isHomepage ? (
                <p id={`${mobileFieldId}-help`} className="mt-1 text-xs text-[#1E293B]/80">
                  রশিদ ও যাচাইয়ের জন্য সচল মোবাইল নম্বর অথবা ইমেইল দিন।
                </p>
              ) : (
                <span id={`${mobileFieldId}-help`} className="sr-only">
                  রশিদ ও যাচাইয়ের জন্য সচল মোবাইল নম্বর অথবা ইমেইল দিন।
                </span>
              )}
              {errors.mobileNumber ? (
                <p id={`${mobileFieldId}-error`} role="alert" className={errorClassName}>
                  {errors.mobileNumber.message}
                </p>
              ) : null}
            </div>

            {/* Amount */}
            <div>
              <label htmlFor={amountFieldId} className={labelClassName}>
                পরিমাণ <span className="text-[#E11D2E]" aria-hidden="true">*</span>
              </label>
              {!isHomepage ? (
                <div className="mb-2 grid grid-cols-4 gap-1.5 sm:mb-2.5 sm:gap-2">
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
                          "min-h-[36px] cursor-pointer rounded-lg border px-1.5 py-1 text-xs font-bold transition-colors sm:min-h-[40px] sm:text-sm",
                          isSelected
                            ? "border-[#009B55] bg-[#009B55] text-white"
                            : "border-[#1E293B]/15 bg-white/95 text-[#1E293B] hover:bg-white",
                        )}
                      >
                        {formatBdt(preset)}
                      </button>
                    );
                  })}
                </div>
              ) : null}
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-[#475569]"
                >
                  ৳
                </span>
                <input
                  id={amountFieldId}
                  type="text"
                  inputMode="numeric"
                  enterKeyHint="done"
                  placeholder="সংখ্যায় লিখুন"
                  aria-invalid={errors.amount ? "true" : undefined}
                  aria-describedby={errors.amount ? `${amountFieldId}-error` : undefined}
                  {...register("amount")}
                  className={cn(inputClassName(Boolean(errors.amount)), "pl-9")}
                />
              </div>
              {errors.amount ? (
                <p id={`${amountFieldId}-error`} role="alert" className={errorClassName}>
                  {errors.amount.message}
                </p>
              ) : null}
            </div>

            {/* Submit - green, aligned with inputs */}
            <div>
              {/* invisible label spacer so button lines up with the inputs */}
              <span
                aria-hidden="true"
                className="invisible mb-1.5 hidden text-sm sm:text-base lg:block"
              >
                &nbsp;
              </span>
              <button
                type="submit"
                disabled={isSubmitting || funds.length === 0}
                className="min-h-[48px] w-full cursor-pointer rounded-lg bg-[#A50016] px-6 text-base font-bold text-white shadow-sm transition-colors hover:bg-[#8B0012] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A50016] disabled:cursor-not-allowed disabled:opacity-60"
              >
                দান করুন
              </button>
            </div>
          </div>

          {/* Tax rebate line */}
          <p className="text-center text-sm font-bold leading-snug text-[#1E293B] sm:text-base">
            কর্জে হাসানা ফাউন্ডেশন রৌমারীতে দান করলে কর রেয়াত পাবেন।{" "}
            <Link
              href="/about"
              className="text-[#A50016] underline-offset-2 hover:underline"
            >
              বিস্তারিত জানতে ক্লিক করুন।
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}