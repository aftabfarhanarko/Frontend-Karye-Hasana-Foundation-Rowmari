"use client";

import { Edit3, Eye, Trash2 } from "lucide-react";

interface RowActionsProps {
  itemLabel: string;
  onPreview?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

export function RowActions({
  itemLabel,
  onPreview,
  onEdit,
  onDelete,
}: RowActionsProps) {
  return (
    <div className="flex items-center justify-end gap-1.5">
      {onPreview ? (
        <button
          type="button"
          onClick={onPreview}
          aria-label={`${itemLabel} প্রিভিউ`}
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#DCE5DF] bg-white text-[#078747] transition-colors hover:bg-[#DCF2E4]/40 cursor-pointer"
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      ) : null}
      {onEdit ? (
        <button
          type="button"
          onClick={onEdit}
          aria-label={`${itemLabel} সম্পাদনা`}
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#DCE5DF] bg-white text-[#202923] transition-colors hover:border-[#078747] hover:text-[#078747] cursor-pointer"
        >
          <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      ) : null}
      {onDelete ? (
        <button
          type="button"
          onClick={onDelete}
          aria-label={`${itemLabel} মুছুন`}
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#DCE5DF] bg-white text-[#B91C1C] transition-colors hover:border-[#B91C1C]/40 hover:bg-[#FEE2E2]/50 cursor-pointer"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
