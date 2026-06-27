"use client";

import type { ColumnDef } from "@tanstack/react-table";

import { Checkbox } from "@/components/ui/checkbox";
import { formatListDate } from "@/lib/date";
import { PREORDER_WHEN_LABELS, type Preorder } from "@/types/preorder";

import { PreorderRowActions } from "./preorder-row-actions";
import { PreorderStatusSwitch } from "./preorder-status-switch";

export const preorderColumns: ColumnDef<Preorder>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) =>
          table.toggleAllPageRowsSelected(Boolean(value))
        }
        aria-label="Select all preorders on this page"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(Boolean(value))}
        aria-label={`Select ${row.original.name}`}
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => (
      <span className="text-foreground font-semibold">{row.original.name}</span>
    ),
  },
  {
    accessorKey: "productsCount",
    header: "Products",
    cell: ({ row }) => row.original.productsCount,
  },
  {
    accessorKey: "preorderWhen",
    header: "Preorder when",
    cell: ({ row }) => (
      <span className="text-muted-foreground">
        {PREORDER_WHEN_LABELS[row.original.preorderWhen]}
      </span>
    ),
  },
  {
    accessorKey: "startsAt",
    header: "Starts at",
    cell: ({ row }) => (
      <span className="text-muted-foreground">
        {formatListDate(row.original.startsAt)}
      </span>
    ),
  },
  {
    accessorKey: "endsAt",
    header: "Ends at",
    cell: ({ row }) => (
      <span className="text-muted-foreground">
        {formatListDate(row.original.endsAt)}
      </span>
    ),
  },
  {
    accessorKey: "isActive",
    header: "Status",
    cell: ({ row }) => (
      <PreorderStatusSwitch
        preorderId={row.original.id}
        isActive={row.original.isActive}
      />
    ),
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => <PreorderRowActions preorder={row.original} />,
    enableSorting: false,
    enableHiding: false,
  },
];
