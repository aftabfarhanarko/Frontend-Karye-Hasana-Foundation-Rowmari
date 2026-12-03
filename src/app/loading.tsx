import { LoadingSkeleton } from "@/components/ui/LoadingSkeleton";

export default function RootLoading() {
  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
      <LoadingSkeleton variant="hero" />
      <LoadingSkeleton variant="stats" />
      <LoadingSkeleton variant="cards" count={3} />
    </div>
  );
}
