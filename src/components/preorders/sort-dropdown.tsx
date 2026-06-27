"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { ArrowDownIcon, ArrowUpDownIcon, ArrowUpIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SORT_FIELD_LABELS,
  type SortDirection,
  type SortField,
} from "@/types/preorder";
import { cn } from "@/lib/utils";

interface SortDropdownProps {
  sortField: SortField;
  sortDirection: SortDirection;
}

const SORT_FIELDS: SortField[] = ["name", "createdAt", "startsAt", "endsAt"];

export function SortDropdown({ sortField, sortDirection }: SortDropdownProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function updateParams(updates: Record<string, string>) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      params.set(key, value);
    }
    params.delete("page");
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Sort preorders">
          <ArrowUpDownIcon className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuLabel>Sort by</DropdownMenuLabel>
        <DropdownMenuRadioGroup
          value={sortField}
          onValueChange={(value) => updateParams({ sort: value })}
        >
          {SORT_FIELDS.map((field) => (
            <DropdownMenuRadioItem key={field} value={field}>
              {SORT_FIELD_LABELS[field]}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onSelect={(event) => {
            event.preventDefault();
            updateParams({ dir: "asc" });
          }}
          className={cn(sortDirection === "asc" && "bg-accent")}
        >
          <ArrowUpIcon className="size-4" />
          Ascending
        </DropdownMenuItem>
        <DropdownMenuItem
          onSelect={(event) => {
            event.preventDefault();
            updateParams({ dir: "desc" });
          }}
          className={cn(sortDirection === "desc" && "bg-accent")}
        >
          <ArrowDownIcon className="size-4" />
          Descending
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
