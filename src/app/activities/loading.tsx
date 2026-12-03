import { LoadingSkeleton } from "@/components/ui/LoadingSkeleton";

export default function ActivitiesLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <LoadingSkeleton variant="cards" count={3} />
    </div>
  );
}
