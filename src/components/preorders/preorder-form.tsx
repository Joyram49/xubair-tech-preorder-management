"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeftIcon, Loader2Icon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { createPreorder, updatePreorder } from "@/lib/actions/preorders";
import { cn } from "@/lib/utils";
import { PREORDER_WHEN_OPTIONS, type Preorder } from "@/types/preorder";
import { toDateTimeLocalValue } from "@/lib/date";

interface PreorderFormProps {
  mode: "create" | "edit";
  preorder?: Preorder;
}

interface FormState {
  name: string;
  productsCount: string;
  preorderWhen: string;
  startsAt: string;
  endsAt: string;
  isActive: boolean;
}

function buildInitialState(preorder?: Preorder): FormState {
  if (!preorder) {
    return {
      name: "",
      productsCount: "1",
      preorderWhen: "out_of_stock",
      startsAt: "",
      endsAt: "",
      isActive: true,
    };
  }

  return {
    name: preorder.name,
    productsCount: String(preorder.productsCount),
    preorderWhen: preorder.preorderWhen,
    startsAt: toDateTimeLocalValue(preorder.startsAt),
    endsAt: toDateTimeLocalValue(preorder.endsAt),
    isActive: preorder.isActive,
  };
}

export function PreorderForm({ mode, preorder }: PreorderFormProps) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(() =>
    buildInitialState(preorder),
  );
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [isPending, startTransition] = useTransition();

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setFieldErrors((prev) => ({ ...prev, [key]: "" }));
  }

  function handleSubmit() {
    setFieldErrors({});

    startTransition(async () => {
      const values = {
        name: form.name,
        productsCount: form.productsCount,
        preorderWhen: form.preorderWhen as
          | "out_of_stock"
          | "regardless_of_stock",
        startsAt: form.startsAt,
        endsAt: form.endsAt || undefined,
        isActive: form.isActive,
      };

      const result =
        mode === "create"
          ? await createPreorder(values)
          : await updatePreorder(preorder!.id, values);

      // On success the action redirects server-side and this code never
      // runs (the promise resolves only via the Next.js redirect error,
      // which startTransition handles for us). We only get here on failure.
      if (!result.success) {
        setFieldErrors(result.fieldErrors ?? {});
        toast.error(result.error ?? "Something went wrong.");
      }
    });
  }

  function handleCancel() {
    router.push("/");
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-10 sm:px-10">
      <div className="mb-6 flex items-center justify-between">
        <Button variant="outline" onClick={handleCancel} disabled={isPending}>
          <ChevronLeftIcon className="size-4" />
          Back
        </Button>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleCancel} disabled={isPending}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={isPending}>
            {isPending && <Loader2Icon className="size-4 animate-spin" />}
            Save changes
          </Button>
        </div>
      </div>

      <div className="bg-card overflow-hidden rounded-xl border shadow-sm">
        <div className="border-b px-6 py-5">
          <h2 className="text-foreground text-base font-semibold">
            Preorder details
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            These values appear in the preorders list.
          </p>
        </div>

        <FormRow
          label="Name"
          required
          description="A label to recognize this preorder by."
          error={fieldErrors.name}
        >
          <Input
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            placeholder="e.g. Holiday restock"
          />
        </FormRow>

        <FormRow
          label="Products"
          description="Number of products covered by this preorder."
          error={fieldErrors.productsCount}
        >
          <div className="flex items-center gap-2">
            <Input
              type="number"
              min={1}
              className="w-24"
              value={form.productsCount}
              onChange={(e) => update("productsCount", e.target.value)}
              aria-invalid={Boolean(fieldErrors.productsCount)}
            />
            <span className="text-muted-foreground text-sm">product(s)</span>
          </div>
        </FormRow>

        <FormRow
          label="Preorder when"
          description="When customers are allowed to preorder."
        >
          <Select
            value={form.preorderWhen}
            onValueChange={(value) => update("preorderWhen", value)}
          >
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PREORDER_WHEN_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormRow>

        <FormRow
          label="Starts at"
          description="When the preorder window opens."
          error={fieldErrors.startsAt}
        >
          <Input
            type="datetime-local"
            value={form.startsAt}
            onChange={(e) => update("startsAt", e.target.value)}
            aria-invalid={Boolean(fieldErrors.startsAt)}
          />
        </FormRow>

        <FormRow
          label="Ends at"
          description="Leave empty for no end date."
          error={fieldErrors.endsAt}
        >
          <Input
            type="datetime-local"
            value={form.endsAt}
            onChange={(e) => update("endsAt", e.target.value)}
            aria-invalid={Boolean(fieldErrors.endsAt)}
          />
        </FormRow>

        <FormRow
          label="Status"
          description="Active preorders are visible to customers."
          isLast
        >
          <div className="flex items-center gap-2">
            <Switch
              checked={form.isActive}
              onCheckedChange={(checked) => update("isActive", checked)}
            />
            <span className="text-muted-foreground text-sm">
              {form.isActive ? "Active" : "Inactive"}
            </span>
          </div>
        </FormRow>

        <div className="bg-muted/30 flex justify-end gap-2 border-t px-6 py-4">
          <Button variant="outline" onClick={handleCancel} disabled={isPending}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={isPending}>
            {isPending && <Loader2Icon className="size-4 animate-spin" />}
            Save changes
          </Button>
        </div>
      </div>
    </div>
  );
}

interface FormRowProps {
  label: string;
  description: string;
  required?: boolean;
  error?: string;
  isLast?: boolean;
  children: React.ReactNode;
}

function FormRow({
  label,
  description,
  required,
  error,
  isLast,
  children,
}: FormRowProps) {
  return (
    <div
      className={cn(
        "grid gap-4 px-6 py-5 sm:grid-cols-2",
        !isLast && "border-b",
      )}
    >
      <div>
        <Label className="text-foreground text-sm font-semibold">
          {label}
          {required && <span className="text-destructive">*</span>}
        </Label>
        <p className="text-muted-foreground mt-1 text-sm">{description}</p>
      </div>
      <div>
        {children}
        {error && <p className="text-destructive mt-1.5 text-sm">{error}</p>}
      </div>
    </div>
  );
}
