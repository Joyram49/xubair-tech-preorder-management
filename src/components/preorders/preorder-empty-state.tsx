import { PackageSearchIcon } from "lucide-react";

interface PreorderEmptyStateProps {
  hasFilter: boolean;
  searchTerm?: string;
}

export function PreorderEmptyState({
  hasFilter,
  searchTerm,
}: PreorderEmptyStateProps) {
  const heading = searchTerm
    ? `No preorders match "${searchTerm}"`
    : hasFilter
      ? "No preorders match this filter"
      : "No preorders yet";

  const body = searchTerm
    ? "Try a different product name, or clear the search."
    : hasFilter
      ? "Try switching to a different tab to see more results."
      : "Create your first preorder to get started.";

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
      <div className="bg-muted flex size-12 items-center justify-center rounded-full">
        <PackageSearchIcon className="text-muted-foreground size-6" />
      </div>
      <div className="space-y-1">
        <p className="text-foreground text-sm font-medium">{heading}</p>
        <p className="text-muted-foreground text-sm">{body}</p>
      </div>
    </div>
  );
}
