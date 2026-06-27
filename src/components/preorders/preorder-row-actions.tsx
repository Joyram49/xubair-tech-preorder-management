"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { Loader2Icon, EyeIcon, PencilIcon, Trash2Icon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { deletePreorder } from "@/lib/actions/preorders";
import type { Preorder } from "@/types/preorder";

interface PreorderRowActionsProps {
  preorder: Preorder;
}

export function PreorderRowActions({ preorder }: PreorderRowActionsProps) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    startTransition(async () => {
      const result = await deletePreorder(preorder.id);

      if (!result.success) {
        toast.error(result.error ?? "Could not delete preorder.");
        return;
      }

      toast.success(`"${preorder.name}" was deleted`);
      setOpen(false);
    });
  }

  return (
    <div className="flex items-center gap-2">
      <Button variant="outline" size="icon" asChild>
        <Link
          href={`/preorders/${preorder.id}`}
          aria-label={`View ${preorder.name}`}
        >
          <EyeIcon className="size-4" />
        </Link>
      </Button>

      <Button variant="outline" size="icon" asChild>
        <Link
          href={`/preorders/${preorder.id}/edit`}
          aria-label={`Edit ${preorder.name}`}
        >
          <PencilIcon className="size-4" />
        </Link>
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <Button
          variant="outline"
          size="icon"
          aria-label={`Delete ${preorder.name}`}
          onClick={() => setOpen(true)}
        >
          <Trash2Icon className="size-4" />
        </Button>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete preorder</DialogTitle>
            <DialogDescription>
              This will permanently delete &ldquo;{preorder.name}&rdquo;. This
              action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={isPending}
            >
              {isPending && <Loader2Icon className="size-4 animate-spin" />}
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
