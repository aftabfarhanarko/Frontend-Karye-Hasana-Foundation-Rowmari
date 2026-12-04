"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, FileCheck2, Loader2, Lock, LockKeyhole, ShieldCheck } from "lucide-react";
import { PrimaryButton, inputClass } from "@/components/dashboard/AdminUi";
import { getCsrfToken } from "@/services/api";
import { useGetAdminMeQuery, useLoginAdminMutation } from "@/store/redux/kjfrApi";

const emptySubscribe = () => () => {};

export default function AdminLoginPage() {
  const router = useRouter();
  const hasSessionHint = useSyncExternalStore(
    emptySubscribe,
    () => Boolean(getCsrfToken()),
    () => false,
  );
  const { data: admin, isLoading: isCheckingAuth } = useGetAdminMeQuery(undefined, {
    skip: !hasSessionHint,
  });
  const [loginAdmin, { isLoading }] = useLoginAdminMutation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isCheckingAuth && admin) {
      router.replace("/dashboard");
    }
  }, [admin, isCheckingAuth, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await loginAdmin({ email: email.trim(), password }).unwrap();
      router.replace("/dashboard");
    } catch (err) {
      const msg =
        typeof err === "object" && err !== null && "message" in err
          ? String((err as { message: string }).message)
          : "ইমেইল বা পাসওয়ার্ড সঠিক নয়।";
      setError(msg);
    }
  };

  if ((hasSessionHint && isCheckingAuth) || admin) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center bg-[#F8F9F7] px-4 py-12">
        <div className="flex items-center gap-2.5 rounded-[12px] border border-[#E8ECE8] bg-white px-5 py-3 text-[13px] font-semibold text-[#780107]">
          <Loader2 className="h-4 w-4 animate-spin" />
          <span>{admin ? "ড্যাশবোর্ডে নেওয়া হচ্ছে..." : "সেশন যাচাই হচ্ছে..."}</span>
        </div>
      </div>
    );
  }

  return (
    <section className="border-b border-[#E8ECE8] bg-[#F8F9F7] py-10 sm:py-14 lg:py-16">
      <div className="mx-auto grid max-w-[1100px] grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Meaningful Editorial Context Column */}
        <div className="space-y-5 lg:col-span-6">
          <div className="space-y-2.5">
            <p className="font-en text-[11px] font-semibold uppercase tracking-[0.14em] text-[#028D47]">
              ADMINISTRATION PORTAL
            </p>
            <h1 className="text-[24px] font-semibold leading-snug tracking-tight text-[#202923] sm:text-[30px]">
              প্রশাসনিক ড্যাশবোর্ডে প্রবেশ করুন
            </h1>
            <p className="text-[14px] leading-[1.8] text-[#333333] sm:text-[15px]">
              কর্জে হাসানা ফাউন্ডেশন রৌমারীর অনুদান যাচাই, কর্জে হাসানা আবেদন পর্যালোচনা, আর্থিক
              প্রতিবেদন হালনাগাদ এবং চলমান মানবিক কার্যক্রম পরিচালনার জন্য অনুমোদিত প্রশাসনিক
              প্যানেল।
            </p>
          </div>

          <ul className="space-y-3 border-t border-[#E8ECE8] pt-5">
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E8ECE8] bg-white text-[#028D47]">
                <FileCheck2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[13.5px] font-semibold text-[#202923]">
                  অনুদান যাচাই ও স্বচ্ছ হিসাব সংরক্ষণ
                </p>
                <p className="text-[12.5px] leading-relaxed text-[#69736D]">
                  প্রাপ্ত অনুদানের ট্রানজেকশন যাচাই এবং স্থায়ী ও কর্জে হাসানা তহবিলের পৃথক হিসাব
                  হালনাগাদ করুন।
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E8ECE8] bg-white text-[#780107]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[13.5px] font-semibold text-[#202923]">
                  কার্যক্রম, কমিটি ও নোটিশ ব্যবস্থাপনা
                </p>
                <p className="text-[12.5px] leading-relaxed text-[#69736D]">
                  মাঠ পর্যায়ের কার্যক্রম, উপকারভোগীর গল্প, নোটিশ বোর্ড ও দাতা তালিকা পরিচালনা করুন।
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E8ECE8] bg-white text-[#202923]">
                <LockKeyhole className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[13.5px] font-semibold text-[#202923]">
                  সুরক্ষিত সেশন ও অডিট লগ
                </p>
                <p className="text-[12.5px] leading-relaxed text-[#69736D]">
                  কেবল অনুমোদিত দায়িত্বশীলদের জন্য এনক্রিপ্টেড সেশন ও প্রতিটি কার্যক্রমের অডিট লগ
                  সংরক্ষিত থাকে।
                </p>
              </div>
            </li>
          </ul>

          <div className="rounded-[12px] border border-[#E8ECE8] bg-white px-4 py-3 text-[12.5px] leading-relaxed text-[#69736D]">
            <strong className="font-semibold text-[#202923]">দাতা ও আবেদনকারীদের জন্য:</strong>{" "}
            অনুদান প্রদান বা কর্জে হাসানার আবেদনের জন্য লগইনের প্রয়োজন নেই — সরাসরি{" "}
            <Link href="/donate" className="font-semibold text-[#780107] hover:underline">
              অনুদান দিন
            </Link>{" "}
            অথবা{" "}
            <Link href="/qard-hasana" className="font-semibold text-[#028D47] hover:underline">
              কর্জে হাসানা আবেদন
            </Link>{" "}
            পাতা ব্যবহার করুন।
          </div>
        </div>

        {/* Clean Login Form Card */}
        <div className="lg:col-span-6">
          <div className="mx-auto w-full max-w-md rounded-[14px] border border-[#E8ECE8] bg-white p-6 sm:p-8">
            <div className="mb-6 text-center">
              <div className="relative mx-auto mb-3.5 h-16 w-20 overflow-hidden rounded-[12px] border border-[#E8ECE8] bg-white p-1.5">
                <Image
                  src="/images/logo.png"
                  alt="কর্জে হাসানা ফাউন্ডেশন রৌমারী লোগো"
                  fill
                  sizes="80px"
                  className="object-contain"
                  priority
                />
              </div>
              <h2 className="text-[19px] font-semibold text-[#202923]">KJFR অ্যাডমিন লগইন</h2>
              <p className="mt-1 text-[12.5px] text-[#69736D]">
                কেবল অনুমোদিত প্রশাসনিক কর্মকর্তাদের জন্য
              </p>
            </div>

            {error ? (
              <div className="mb-4 rounded-[10px] border border-[#780107]/25 bg-[#780107]/[0.06] px-3.5 py-2.5 text-[12.5px] font-semibold text-[#780107]">
                {error}
              </div>
            ) : null}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-[12px] font-semibold text-[#202923]">
                  প্রশাসনিক ইমেইল
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@karjehasanaroumari.org"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[12px] font-semibold text-[#202923]">
                  পাসওয়ার্ড
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className={`${inputClass} pr-10`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "পাসওয়ার্ড লুকান" : "পাসওয়ার্ড দেখুন"}
                    aria-pressed={showPassword}
                    className="absolute top-1/2 right-2.5 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-[#69736D] transition-colors hover:bg-[#F5F7F4] hover:text-[#202923]"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
              <PrimaryButton type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Lock className="h-4 w-4" />
                )}
                <span>{isLoading ? "লগইন হচ্ছে..." : "লগইন করুন"}</span>
              </PrimaryButton>
            </form>

            <div className="mt-5 border-t border-[#E8ECE8] pt-4 text-center">
              <Link href="/" className="text-[12.5px] font-semibold text-[#028D47] hover:underline">
                ← মূল ওয়েবসাইটে ফিরে যান
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
