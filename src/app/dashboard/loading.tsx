import { Loader2 } from "lucide-react";

export default function DashboardRouteLoading() {
  return (
    <div className="flex min-h-[55vh] items-center justify-center">
      <div className="flex items-center gap-2.5 rounded-[12px] border border-[#E8ECE8] bg-white px-5 py-3 text-[13px] font-semibold text-[#780107]">
        <Loader2 className="h-4 w-4 animate-spin" />
        <span>লোড হচ্ছে...</span>
      </div>
    </div>
  );
}
