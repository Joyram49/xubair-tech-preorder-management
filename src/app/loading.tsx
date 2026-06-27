import { Skeleton } from "@/components/ui/skeleton";

export default function PreordersLoading() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-10 sm:px-10">
      <div className="mb-6 flex items-center justify-between">
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-9 w-40" />
      </div>

      <div className="bg-card overflow-hidden rounded-xl border shadow-sm">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <Skeleton className="h-9 w-56" />
          <Skeleton className="h-9 w-9" />
        </div>

        <div className="divide-y">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="flex items-center gap-4 px-4 py-4">
              <Skeleton className="size-4 rounded-sm" />
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-4 w-10" />
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-4 w-36" />
              <Skeleton className="ml-auto h-5 w-9 rounded-full" />
              <Skeleton className="size-8 rounded-md" />
              <Skeleton className="size-8 rounded-md" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
