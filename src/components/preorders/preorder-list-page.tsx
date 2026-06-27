"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type RowSelectionState,
} from "@tanstack/react-table";
import { AnimatePresence, motion } from "framer-motion";
import { PlusIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Preorder, PreorderListQuery } from "@/types/preorder";

import { preorderColumns } from "./preorder-columns";
import { PreorderEmptyState } from "./preorder-empty-state";
import { PreorderPagination } from "./preorder-pagination";
import { PreorderSearch } from "./preorder-search";
import { SortDropdown } from "./sort-dropdown";
import { StatusFilterTabs } from "./status-filter-tabs";

interface PreorderListPageProps {
  preorders: Preorder[];
  total: number;
  page: number;
  pageSize: number;
  query: PreorderListQuery;
  statusCounts: { all: number; active: number; inactive: number };
}

export function PreorderListPage({
  preorders,
  total,
  page,
  pageSize,
  query,
}: PreorderListPageProps) {
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

  // Filtering, sorting, and paging all trigger a fresh server fetch and a
  // new `preorders` array — clear stale selections when that happens so a
  // checkbox never appears "checked" for a row the user never saw checked.
  useEffect(() => {
    setRowSelection({});
  }, [preorders]);

  const table = useReactTable({
    data: preorders,
    columns: preorderColumns,
    getCoreRowModel: getCoreRowModel(),
    getRowId: (row) => row.id,
    state: { rowSelection },
    onRowSelectionChange: setRowSelection,
    enableRowSelection: true,
  });

  const hasRows = preorders.length > 0;

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-10 sm:px-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-foreground text-2xl font-bold tracking-tight">
          Preorders
        </h1>
        <div className="flex items-center gap-3">
          <PreorderSearch initialValue={query.search} />
          <Button asChild>
            <Link href="/preorders/new">
              <PlusIcon className="size-4" />
              Create Preorder
            </Link>
          </Button>
        </div>
      </div>

      <div className="bg-card overflow-hidden rounded-xl border shadow-sm">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <StatusFilterTabs value={query.status} />
          <SortDropdown
            sortField={query.sortField}
            sortDirection={query.sortDirection}
          />
        </div>

        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="hover:bg-transparent">
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {hasRows ? (
              <AnimatePresence initial={false}>
                {table.getRowModel().rows.map((row) => (
                  <motion.tr
                    key={row.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    data-state={row.getIsSelected() ? "selected" : undefined}
                    className="hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors last:border-0"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </TableCell>
                    ))}
                  </motion.tr>
                ))}
              </AnimatePresence>
            ) : (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={preorderColumns.length} className="p-0">
                  <PreorderEmptyState
                    hasFilter={query.status !== "all"}
                    searchTerm={query.search}
                  />
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        <div className="border-t">
          <PreorderPagination page={page} pageSize={pageSize} total={total} />
        </div>
      </div>
    </div>
  );
}
