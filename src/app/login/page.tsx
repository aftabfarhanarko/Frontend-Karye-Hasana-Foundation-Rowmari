"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, Lock } from "lucide-react";
import { PrimaryButton, inputClass } from "@/components/dashboard/AdminUi";
import { useGetAdminMeQuery, useLoginAdminMutation } from "@/store/redux/kjfrApi";

export default function AdminLoginPage() {
  const router = useRouter();
  const { data: admin, isLoading: isCheckingAuth } = useGetAdminMeQuery();
  const [loginAdmin, { isLoading }] = useLoginAdminMutation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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

  if (isCheckingAuth || admin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAFAF7]">
        <div className="flex items-center gap-2.5 text-sm font-semibold text-[#A50016]">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>{admin ? "ড্যাশবোর্ডে নেওয়া হচ্ছে..." : "সেশন যাচাই হচ্ছে..."}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FAFAF7] p-4">
      <div className="w-full max-w-md rounded-2xl border border-[#E8EAE5] bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-6 text-center">
          <div className="relative mx-auto mb-4 h-16 w-16 overflow-hidden rounded-2xl border border-[#E8EAE5] bg-white p-1.5 shadow-xs">
            <Image
              src="/images/logo.png"
              alt="কর্জে হাসানা ফাউন্ডেশন রৌমারী লোগো"
              fill
              sizes="64px"
              className="object-contain"
              priority
            />
          </div>
          <h1 className="text-xl font-bold text-[#334155]">KJFR অ্যাডমিন লগইন</h1>
          <p className="mt-1 text-xs font-medium text-[#64748B]">
            কর্জে হাসানা ফাউন্ডেশন রৌমারী — সুপার অ্যাডমিন প্যানেল
          </p>
        </div>

        {error ? (
          <div className="mb-4 rounded-xl border border-[#A50016]/25 bg-[#A50016]/5 px-3.5 py-2.5 text-xs font-semibold text-[#A50016]">
            {error}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#334155]">ইমেইল</label>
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
            <label className="mb-1.5 block text-xs font-semibold text-[#334155]">পাসওয়ার্ড</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className={inputClass}
            />
          </div>
          <PrimaryButton type="submit" disabled={isLoading} className="w-full">
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
            <span>{isLoading ? "লগইন হচ্ছে..." : "লগইন করুন"}</span>
          </PrimaryButton>
        </form>

        <div className="mt-6 border-t border-[#E8EAE5] pt-4 text-center">
          <Link
            href="/"
            className="text-xs font-semibold text-[#009B55] hover:underline"
          >
            ← মূল ওয়েবসাইটে ফিরে যান
          </Link>
        </div>
      </div>
    </div>
  );
}
