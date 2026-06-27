import { Skeleton } from "@/components/ui/skeleton";

export default function PreorderFormLoading() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-10 sm:px-10">
      <div className="mb-6 flex items-center justify-between">
        <Skeleton className="h-9 w-20" />
        <div className="flex items-center gap-2">
          <Skeleton className="h-9 w-20" />
          <Skeleton className="h-9 w-32" />
        </div>
      </div>

      <div className="bg-card overflow-hidden rounded-xl border shadow-sm">
        <div className="border-b px-6 py-5">
          <Skeleton className="h-5 w-36" />
          <Skeleton className="mt-2 h-4 w-56" />
        </div>

        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="grid gap-4 border-b px-6 py-5 sm:grid-cols-2"
          >
            <div>
              <Skeleton className="h-4 w-24" />
              <Skeleton className="mt-2 h-3 w-40" />
            </div>
            <Skeleton className="h-9 w-full" />
          </div>
        ))}
      </div>
    </div>
  );
}
