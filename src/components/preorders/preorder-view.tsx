import Link from "next/link";
import { ChevronLeftIcon, PencilIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { formatListDate } from "@/lib/date";
import { PREORDER_WHEN_LABELS, type Preorder } from "@/types/preorder";

interface PreorderViewProps {
  preorder: Preorder;
}

export function PreorderView({ preorder }: PreorderViewProps) {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-10 sm:px-10">
      <div className="mb-6 flex items-center justify-between">
        <Button variant="outline" asChild>
          <Link href="/">
            <ChevronLeftIcon className="size-4" />
            Back
          </Link>
        </Button>
        <Button asChild>
          <Link href={`/preorders/${preorder.id}/edit`}>
            <PencilIcon className="size-4" />
            Edit
          </Link>
        </Button>
      </div>

      <div className="bg-card overflow-hidden rounded-xl border shadow-sm">
        <div className="border-b px-6 py-5">
          <h2 className="text-foreground text-base font-semibold">
            {preorder.name}
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">Preorder details</p>
        </div>

        <ViewRow label="Name">{preorder.name}</ViewRow>
        <ViewRow label="Products">
          {preorder.productsCount} product
          {preorder.productsCount === 1 ? "" : "s"}
        </ViewRow>
        <ViewRow label="Preorder when">
          {PREORDER_WHEN_LABELS[preorder.preorderWhen]}
        </ViewRow>
        <ViewRow label="Starts at">{formatListDate(preorder.startsAt)}</ViewRow>
        <ViewRow label="Ends at">
          {preorder.endsAt ? formatListDate(preorder.endsAt) : "No end date"}
        </ViewRow>
        <ViewRow label="Status" isLast>
          <div className="flex items-center gap-2">
            <Switch checked={preorder.isActive} disabled aria-readonly />
            <span className="text-muted-foreground text-sm">
              {preorder.isActive ? "Active" : "Inactive"}
            </span>
          </div>
        </ViewRow>
      </div>
    </div>
  );
}

interface ViewRowProps {
  label: string;
  isLast?: boolean;
  children: React.ReactNode;
}

function ViewRow({ label, isLast, children }: ViewRowProps) {
  return (
    <div
      className={`grid gap-4 px-6 py-5 sm:grid-cols-2 ${isLast ? "" : "border-b"}`}
    >
      <div className="text-foreground text-sm font-semibold">{label}</div>
      <div className="text-foreground text-sm">{children}</div>
    </div>
  );
}
