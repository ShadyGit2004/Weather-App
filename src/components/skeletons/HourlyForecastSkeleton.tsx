import { Skeleton } from "@/components/ui/skeleton";

const HourlyForecastSkeleton = () => {
  return (
    <div className="flex gap-3 overflow-hidden">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="min-w-[120px] rounded-2xl border p-4">
          <Skeleton className="mx-auto h-4 w-14" />

          <Skeleton className="mx-auto my-4 h-12 w-12 rounded-full" />

          <Skeleton className="mx-auto h-6 w-16" />

          <Skeleton className="mx-auto mt-2 h-3 w-20" />
        </div>
      ))}
    </div>
  );
};

export default HourlyForecastSkeleton;
