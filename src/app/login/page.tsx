"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, Lock } from "lucide-react";
import { inputClass } from "@/components/dashboard/AdminUi";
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
      <div className="flex min-h-screen items-center justify-center bg-[#F4F7F5]">
        <div className="flex items-center gap-2.5 text-sm font-bold text-[#078747]">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>{admin ? "ড্যাশবোর্ডে নেওয়া হচ্ছে..." : "সেশন যাচাই হচ্ছে..."}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F4F7F5] p-4">
      <div className="w-full max-w-md rounded-2xl border border-[#DCE5DF] bg-white p-8 shadow-sm">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#078747]/10 text-[#078747]">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="text-xl font-extrabold text-[#202923]">KJFR অ্যাডমিন লগইন</h1>
          <p className="mt-1 text-xs text-[#68746C]">
            কর্জে হাসানা ফাউন্ডেশন রৌমারী — সুপার অ্যাডমিন প্যানেল
          </p>
        </div>

        {error ? (
          <div className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
            {error}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#35453C]">ইমেইল</label>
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
            <label className="mb-1.5 block text-xs font-bold text-[#35453C]">পাসওয়ার্ড</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className={inputClass}
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#078747] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#066e3a] disabled:opacity-60 cursor-pointer"
          >
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            <span>{isLoading ? "লগইন হচ্ছে..." : "লগইন করুন"}</span>
          </button>
        </form>

        <div className="mt-5 text-center">
          <Link href="/" className="text-xs font-semibold text-[#68746C] hover:text-[#078747]">
            ← মূল ওয়েবসাইটে ফিরে যান
          </Link>
        </div>
      </div>
    </div>
  );
}
