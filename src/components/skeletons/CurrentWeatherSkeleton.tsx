import { Skeleton } from "@/components/ui/skeleton";

const CurrentWeatherSkeleton = () => {
  return (
    <div className="rounded-3xl border p-5">
      <div className="flex justify-between">
        <div className="space-y-3">
          <Skeleton className="h-5 w-28" />
          <Skeleton className="h-12 w-24" />
          <Skeleton className="h-4 w-32" />
        </div>

        <div className="flex gap-4">
          <Skeleton className="h-10 w-10 rounded-full" />
          <Skeleton className="h-10 w-10 rounded-full" />
          <Skeleton className="h-10 w-10 rounded-full" />
        </div>
      </div>

      <div className="mb-5 flex items-center flex-col gap-3 mx-auto"> 
        <Skeleton className="h-12 w-12 rounded-full" />
        <Skeleton className="h-5 w-22" />
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Skeleton className="h-16 rounded-2xl" />
        <Skeleton className="h-16 rounded-2xl" />
        <Skeleton className="h-16 rounded-2xl" />
        <Skeleton className="h-16 rounded-2xl" />
      </div>
    </div>
  );
};

export default CurrentWeatherSkeleton;
