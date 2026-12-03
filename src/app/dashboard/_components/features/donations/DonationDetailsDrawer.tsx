"use client";

import { useEffect, useState } from "react";
import { ShieldCheck } from "lucide-react";
import type { AdminDonationRecord } from "@/app/dashboard/_types";
import { formatBdt, formatBengaliDate } from "@/lib/utils/format";
import {
  FormDrawer,
  ImagePreview,
  StatusBadge,
  dashboardTextareaClass,
} from "@/app/dashboard/_components/shared";
import { Button } from "@/components/ui/Button";

interface DonationDetailsDrawerProps {
  donation: AdminDonationRecord | null;
  onClose: () => void;
  onSaveNotes: (id: string, notes: string) => void;
  onRequestApprove: (donation: AdminDonationRecord) => void;
  onRequestReject: (donation: AdminDonationRecord) => void;
}

export function DonationDetailsDrawer({
  donation,
  onClose,
  onSaveNotes,
  onRequestApprove,
  onRequestReject,
}: DonationDetailsDrawerProps) {
  const [noteDraft, setNoteDraft] = useState("");

  useEffect(() => {
    setNoteDraft(donation?.internalNotes ?? "");
  }, [donation]);

  return (
    <FormDrawer
      open={Boolean(donation)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      title={donation ? `অনুদান বিস্তারিত — ${donation.referenceCode}` : ""}
      description="অনুদানের সকল তথ্য, পেমেন্ট স্ক্রিনশট ও যাচাই নোট পর্যালোচনা করুন।"
      footer={
        donation && donation.status === "PENDING" ? (
          <div className="flex flex-wrap items-center justify-end gap-2.5">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="bg-[#B91C1C] text-white hover:bg-[#991B1B]"
              onClick={() => onRequestReject(donation)}
            >
              Reject Donation
            </Button>
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={() => onRequestApprove(donation)}
            >
              Approve Donation
            </Button>
          </div>
        ) : undefined
      }
    >
      {donation ? (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#DCE5DF] bg-[#F8FAF8] p-4">
            <div>
              <p className="text-xs text-[#68746C]">বর্তমান অবস্থা</p>
              <div className="mt-1 flex items-center gap-2">
                <StatusBadge status={donation.status} />
                {donation.status === "APPROVED" ? (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#078747]">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    Verified Total-এ অন্তর্ভুক্ত
                  </span>
                ) : null}
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-[#68746C]">অনুদানের পরিমাণ</p>
              <p className="text-2xl font-extrabold text-[#078747]">
                {formatBdt(donation.amount)}
              </p>
            </div>
          </div>

          {donation.status === "REJECTED" && donation.rejectionReason ? (
            <div className="rounded-xl border border-[#DC2626]/25 bg-[#FEE2E2]/55 p-4 text-xs text-[#991B1B]">
              <p className="font-bold">বাতিলের কারণ:</p>
              <p className="mt-1">{donation.rejectionReason}</p>
            </div>
          ) : null}

          <div className="divide-y divide-[#F0F4F1] rounded-xl border border-[#DCE5DF] bg-white px-4 text-sm">
            {[
              { label: "দাতার নাম", value: donation.donorName, strong: true },
              { label: "মোবাইল নম্বর", value: donation.mobileNumber, mono: true },
              { label: "অনুদান তহবিল", value: donation.donationFundTitle },
              { label: "পেমেন্ট মাধ্যম", value: donation.paymentMethodName },
              { label: "প্রেরকের অ্যাকাউন্ট", value: donation.senderAccount, mono: true },
              { label: "Transaction ID", value: donation.transactionId, mono: true, highlight: true },
              {
                label: "জমাদানের তারিখ",
                value: formatBengaliDate(donation.submittedAt) ?? donation.submittedAt,
              },
            ].map((row) => (
              <div key={row.label} className="flex justify-between gap-4 py-3">
                <span className="text-[#68746C]">{row.label}</span>
                <span
                  className={`text-right ${row.mono ? "font-mono" : ""} ${
                    row.highlight
                      ? "font-bold text-[#078747]"
                      : row.strong
                        ? "font-bold text-[#202923]"
                        : "font-semibold text-[#202923]"
                  }`}
                >
                  {row.value}
                </span>
              </div>
            ))}
            {donation.donorNote ? (
              <div className="py-3">
                <span className="block text-xs text-[#68746C]">দাতার মন্তব্য</span>
                <p className="mt-1 text-sm text-[#202923]">{donation.donorNote}</p>
              </div>
            ) : null}
          </div>

          <div>
            <p className="mb-2 text-sm font-bold text-[#202923]">Payment Screenshot Preview</p>
            {donation.screenshotUrl ? (
              <ImagePreview
                src={donation.screenshotUrl}
                alt="পেমেন্ট স্ক্রিনশট"
                aspectClass="aspect-[16/10]"
              />
            ) : (
              <div className="rounded-xl border border-dashed border-[#DCE5DF] bg-[#F8FAF8] p-6 text-center text-xs text-[#68746C]">
                কোনো পেমেন্ট স্ক্রিনশট সংযুক্ত করা হয়নি
              </div>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-bold text-[#202923]">
              Internal Admin Notes
            </label>
            <textarea
              rows={3}
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              placeholder="অভ্যন্তরীণ যাচাই সংক্রান্ত নোট লিখুন..."
              className={dashboardTextareaClass()}
            />
            <div className="mt-2 flex justify-end">
              <Button
                type="button"
                variant="outlineGreen"
                size="sm"
                onClick={() => onSaveNotes(donation.id, noteDraft)}
              >
                Save Note
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </FormDrawer>
  );
}
