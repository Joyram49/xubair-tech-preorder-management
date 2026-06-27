"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";

import { Switch } from "@/components/ui/switch";
import { setPreorderActive } from "@/lib/actions/preorders";

interface PreorderStatusSwitchProps {
  preorderId: string;
  isActive: boolean;
}

export function PreorderStatusSwitch({
  preorderId,
  isActive,
}: PreorderStatusSwitchProps) {
  // Optimistic local copy so the switch flips immediately, then
  // reconciles with the server result (and rolls back on failure).
  const [optimisticActive, setOptimisticActive] = useState(isActive);
  const [isPending, startTransition] = useTransition();

  function handleCheckedChange(checked: boolean) {
    setOptimisticActive(checked);

    startTransition(async () => {
      const result = await setPreorderActive(preorderId, checked);

      if (!result.success) {
        setOptimisticActive(!checked);
        toast.error(result.error ?? "Could not update status.");
        return;
      }

      toast.success(checked ? "Preorder activated" : "Preorder deactivated");
    });
  }

  return (
    <Switch
      checked={optimisticActive}
      onCheckedChange={handleCheckedChange}
      disabled={isPending}
      aria-label={
        optimisticActive ? "Deactivate preorder" : "Activate preorder"
      }
    />
  );
}
