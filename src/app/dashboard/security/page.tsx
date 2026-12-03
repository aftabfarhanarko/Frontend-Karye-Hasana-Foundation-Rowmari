"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Globe,
  KeyRound,
  Laptop,
  LogOut,
  ShieldCheck,
  Smartphone,
  Tablet,
} from "lucide-react";
import {
  changePasswordSchema,
  type ChangePasswordFormValues,
} from "@/app/dashboard/_validations/dashboard";
import { useDashboardDataStore } from "@/app/dashboard/_stores/dashboard-data.store";
import { useDashboardUiStore } from "@/app/dashboard/_stores/dashboard-ui.store";
import type { AdminSessionRecord } from "@/app/dashboard/_types/dashboard.types";
import { PageHeader } from "@/app/dashboard/_components/shared/PageHeader";
import { StatusBadge } from "@/app/dashboard/_components/shared/StatusBadge";
import { ConfirmDialog } from "@/app/dashboard/_components/shared/ConfirmDialog";
import { Button } from "@/components/ui/Button";

function DeviceIcon({ type }: { type: AdminSessionRecord["deviceType"] }) {
  if (type === "mobile") return <Smartphone className="h-5 w-5" aria-hidden="true" />;
  if (type === "tablet") return <Tablet className="h-5 w-5" aria-hidden="true" />;
  return <Laptop className="h-5 w-5" aria-hidden="true" />;
}

export default function DashboardSecurityPage() {
  const sessions = useDashboardDataStore((s) => s.sessions);
  const revokeSession = useDashboardDataStore((s) => s.revokeSession);
  const pushToast = useDashboardUiStore((s) => s.pushToast);

  const [revokeTarget, setRevokeTarget] = useState<AdminSessionRecord | null>(null);

  const currentSession = sessions.find((s) => s.isCurrent);
  const otherSessions = sessions.filter((s) => !s.isCurrent);

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    mode: "onTouched",
  });

  const onChangePassword = () => {
    reset();
    pushToast({
      title: "পাসওয়ার্ড পরিবর্তন অনুরোধ যাচাইকৃত (Mock)",
      description:
        "ব্যাকএন্ড Passport/JWT যুক্ত হলে এখান থেকে সরাসরি পাসওয়ার্ড হালনাগাদ হবে।",
      variant: "success",
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Security & Sessions"
        description="সক্রিয় ব্রাউজার সেশন পর্যবেক্ষণ এবং সুপার অ্যাডমিন পাসওয়ার্ড সুরক্ষা ব্যবস্থাপনা।"
        badgeText="Mock Session Preview"
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Active Sessions Column */}
        <div className="space-y-5 xl:col-span-7">
          {/* Current Device Highlight Card */}
          <div className="rounded-xl border border-[#078747]/35 bg-white p-5 shadow-2xs">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#078747]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Current Session (এই ডিভাইস)</span>
            </div>

            {currentSession ? (
              <div className="mt-4 flex flex-col justify-between gap-4 rounded-xl border border-[#078747]/20 bg-[#DCF2E4]/30 p-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#078747] text-white">
                    <DeviceIcon type={currentSession.deviceType} />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-extrabold text-[#202923]">
                        {currentSession.deviceName}
                      </p>
                      <StatusBadge status="CURRENT" label="Current Device" />
                    </div>
                    <p className="mt-1 text-xs text-[#35453C]">
                      {currentSession.browser} • {currentSession.os}
                    </p>
                    <p className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-[#68746C]">
                      <span className="inline-flex items-center gap-1 font-mono">
                        <Globe className="h-3 w-3" aria-hidden="true" />
                        {currentSession.ipAddress}
                      </span>
                      <span>• {currentSession.location}</span>
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#078747]">
                  {currentSession.lastActiveAt}
                </span>
              </div>
            ) : null}
          </div>

          {/* Other Active Sessions */}
          <div className="rounded-xl border border-[#DCE5DF] bg-white p-5 shadow-2xs">
            <h2 className="text-base font-extrabold text-[#202923]">
              Other Active Sessions ({otherSessions.length})
            </h2>
            <p className="mt-0.5 text-xs text-[#68746C]">
              অন্যান্য ডিভাইস থেকে লগইন করা সেশন প্রয়োজনে রিভোক (Revoke) করুন।
            </p>

            {otherSessions.length === 0 ? (
              <div className="mt-4 rounded-lg border border-dashed border-[#DCE5DF] bg-[#F8FAF8] p-6 text-center text-xs text-[#68746C]">
                অন্য কোনো ডিভাইসে সক্রিয় সেশন নেই।
              </div>
            ) : (
              <div className="mt-4 divide-y divide-[#F0F4F1]">
                {otherSessions.map((session) => (
                  <div
                    key={session.id}
                    className="flex flex-col justify-between gap-3 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] text-[#35453C]">
                        <DeviceIcon type={session.deviceType} />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-sm font-bold text-[#202923]">
                            {session.deviceName}
                          </p>
                          <StatusBadge status={session.status} />
                        </div>
                        <p className="mt-0.5 text-xs text-[#68746C]">
                          {session.browser} • {session.os} •{" "}
                          <span className="font-mono">{session.ipAddress}</span>
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#68746C]">
                          {session.location} — সর্বশেষ সক্রিয়: {session.lastActiveAt}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setRevokeTarget(session)}
                      className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-[#DC2626]/30 bg-[#FEE2E2]/45 px-3 text-xs font-bold text-[#B91C1C] hover:bg-[#FEE2E2] cursor-pointer"
                    >
                      <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Revoke Session</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Change Password Form */}
        <form
          onSubmit={handleSubmit(onChangePassword)}
          noValidate
          className="h-fit space-y-4 rounded-xl border border-[#DCE5DF] bg-white p-6 shadow-2xs xl:col-span-5"
        >
          <div className="flex items-center gap-2.5 border-b border-[#F0F4F1] pb-3">
            <KeyRound className="h-5 w-5 text-[#078747]" aria-hidden="true" />
            <div>
              <h2 className="text-base font-extrabold text-[#202923]">Change Password</h2>
              <p className="text-xs text-[#68746C]">
                শক্তিশালী পাসওয়ার্ড দিয়ে সুপার অ্যাডমিন অ্যাকাউন্ট সুরক্ষিত রাখুন
              </p>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-bold text-[#202923]">
              বর্তমান পাসওয়ার্ড <span className="text-[#B91C1C]">*</span>
            </label>
            <input
              type="password"
              {...register("currentPassword")}
              className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
            />
            {errors.currentPassword ? (
              <p className="mt-1 text-xs font-semibold text-[#B91C1C]">
                {errors.currentPassword.message}
              </p>
            ) : null}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-bold text-[#202923]">
              নতুন পাসওয়ার্ড <span className="text-[#B91C1C]">*</span>
            </label>
            <input
              type="password"
              {...register("newPassword")}
              className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
            />
            {errors.newPassword ? (
              <p className="mt-1 text-xs font-semibold text-[#B91C1C]">
                {errors.newPassword.message}
              </p>
            ) : (
              <p className="mt-1 text-[11px] text-[#68746C]">
                ন্যূনতম ৮ অক্ষর, একটি বড় হাতের অক্ষর এবং একটি সংখ্যা থাকতে হবে।
              </p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-bold text-[#202923]">
              নতুন পাসওয়ার্ড নিশ্চিত করুন <span className="text-[#B91C1C]">*</span>
            </label>
            <input
              type="password"
              {...register("confirmPassword")}
              className="h-10 w-full rounded-lg border border-[#DCE5DF] bg-[#F8FAF8] px-3 text-sm focus:border-[#078747] focus:bg-white focus:outline-none"
            />
            {errors.confirmPassword ? (
              <p className="mt-1 text-xs font-semibold text-[#B91C1C]">
                {errors.confirmPassword.message}
              </p>
            ) : null}
          </div>

          <Button
            type="submit"
            variant="primary"
            size="md"
            disabled={isSubmitting}
            className="w-full"
          >
            Update Password (Mock)
          </Button>
        </form>
      </div>

      <ConfirmDialog
        open={Boolean(revokeTarget)}
        onOpenChange={(open) => {
          if (!open) setRevokeTarget(null);
        }}
        title="ডিভাইস সেশন বাতিল করবেন?"
        description={`"${revokeTarget?.deviceName ?? ""}" (${revokeTarget?.ipAddress ?? ""}) থেকে সেশনটি বিচ্ছিন্ন করা হবে।`}
        confirmLabel="হ্যাঁ, Revoke করুন"
        variant="danger"
        onConfirm={() => {
          if (!revokeTarget) return;
          revokeSession(revokeTarget.id);
          pushToast({
            title: "সেশন বাতিল করা হয়েছে (Mock)",
            description: revokeTarget.deviceName,
            variant: "info",
          });
          setRevokeTarget(null);
        }}
      />
    </div>
  );
}
