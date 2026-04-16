import { Skeleton } from "@/app/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="flex flex-col gap-2 w-full h-fit justify-center items-center mt-10">
      <Skeleton className="h-6 w-20" />
      <Skeleton className="h-6 w-20" />
      <Skeleton className="h-10 w-20" />
      <div className="grow">
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-2">
          <Skeleton className="w-[300px] h-[350px] rounded-sm" />
          <Skeleton className="w-[300px] h-[350px] rounded-sm" />
          <Skeleton className="w-[300px] h-[350px] rounded-sm" />
          <Skeleton className="w-[300px] h-[350px] rounded-sm" />
          <Skeleton className="w-[300px] h-[350px] rounded-sm" />
          <Skeleton className="w-[300px] h-[350px] rounded-sm" />
        </div>
      </div>
    </div>
  );
}
