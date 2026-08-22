import { Skeleton } from "@/components/ui/skeleton";

const DailyForecastSkeleton = () => {
  return (
    <div className="flex gap-3 overflow-hidden">
      {Array.from({ length: 5 }).map((_, index) => (
        <div key={index} className="min-w-[150px] rounded-2xl border p-4">
          <Skeleton className="h-4 w-20" />

          <Skeleton className="mx-auto my-4 h-14 w-14 rounded-full" />

          <Skeleton className="mx-auto h-6 w-24" />

          <div className="mt-3 flex justify-between">
            <Skeleton className="h-4 w-8" />
            <Skeleton className="h-4 w-8" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default DailyForecastSkeleton;
