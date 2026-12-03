"use client";

import type { DonationFund } from "@/types/api";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface DonationFundSelectorProps {
  id: string;
  name: string;
  funds: DonationFund[];
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  disabled?: boolean;
  hasError?: boolean;
  describedBy?: string;
}

export function DonationFundSelector({
  id,
  name,
  funds,
  value,
  onChange,
  onBlur,
  disabled,
  hasError,
  describedBy,
}: DonationFundSelectorProps) {
  return (
    <Select
      name={name}
      value={value || undefined}
      onValueChange={onChange}
      onOpenChange={(open) => {
        if (!open) onBlur?.();
      }}
      disabled={disabled}
      required
    >
      <SelectTrigger
        id={id}
        onBlur={onBlur}
        aria-invalid={hasError ? "true" : undefined}
        aria-describedby={describedBy}
        className="w-full"
      >
        <SelectValue placeholder="অনুদান তহবিল নির্বাচন করুন" />
      </SelectTrigger>

      <SelectContent>
        <SelectGroup>
          <SelectLabel>সক্রিয় অনুদান তহবিলসমূহ</SelectLabel>
          {funds.map((fund) => (
            <SelectItem key={fund.id} value={fund.id}>
              {fund.title}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
