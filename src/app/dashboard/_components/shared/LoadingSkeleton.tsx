export function LoadingSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div className="space-y-3 rounded-xl border border-[#DCE5DF] bg-white p-5">
      <div className="h-5 w-48 animate-pulse rounded bg-[#EAF1EC]" />
      {Array.from({ length: rows }).map((_, idx) => (
        <div key={idx} className="h-12 w-full animate-pulse rounded-lg bg-[#F3F6F4]" />
      ))}
    </div>
  );
}
