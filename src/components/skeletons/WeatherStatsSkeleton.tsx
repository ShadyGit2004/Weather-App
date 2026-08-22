import { Skeleton } from "@/components/ui/skeleton";

const WeatherStatsSkeleton = () => {
  return (
    <div className="flex flex-col gap-6 border rounded-3xl p-5">
      <div>
        <Skeleton className="mb-2 h-6 w-36 rounded-sm" />
        <Skeleton className="h-6 w-22 rounded-sm" />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        <Skeleton className="h-15 rounded-xl" />
        <Skeleton className="h-15 rounded-xl" />
        <Skeleton className="h-15 rounded-xl" />
        <Skeleton className="h-15 rounded-xl" />
        <Skeleton className="h-15 rounded-xl" />
        <Skeleton className="h-15 rounded-xl" />
        <Skeleton className="h-15 rounded-xl" />
        <Skeleton className="h-15 rounded-xl" />
      </div>
    </div>
  );
}

export default WeatherStatsSkeleton