"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { getPreorderSuggestions } from "@/lib/data/preorders";
import { prisma } from "@/lib/prisma";
import {
  preorderFormSchema,
  type PreorderFormValues,
} from "@/lib/validations/preorder";
import type { PreorderSuggestion } from "@/types/preorder";

export interface ActionResult {
  success: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
}

function toFieldErrors(
  error: ReturnType<typeof preorderFormSchema.safeParse>["error"],
): Record<string, string> {
  const fieldErrors: Record<string, string> = {};
  if (!error) return fieldErrors;
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  }
  return fieldErrors;
}

/** Creates a new preorder. Redirects to the list page on success. */
export async function createPreorder(
  values: PreorderFormValues,
): Promise<ActionResult> {
  const parsed = preorderFormSchema.safeParse(values);

  if (!parsed.success) {
    return {
      success: false,
      error: "Please fix the highlighted fields.",
      fieldErrors: toFieldErrors(parsed.error),
    };
  }

  const { name, productsCount, preorderWhen, startsAt, endsAt, isActive } =
    parsed.data;

  try {
    await prisma.preorder.create({
      data: {
        name,
        productsCount,
        preorderWhen,
        startsAt: new Date(startsAt),
        endsAt: endsAt ? new Date(endsAt) : null,
        isActive,
      },
    });
  } catch (error) {
    console.error("Failed to create preorder:", error);
    return {
      success: false,
      error: "Something went wrong while creating the preorder.",
    };
  }

  revalidatePath("/");
  redirect("/");
}

/** Updates an existing preorder. Redirects to the list page on success. */
export async function updatePreorder(
  id: string,
  values: PreorderFormValues,
): Promise<ActionResult> {
  const parsed = preorderFormSchema.safeParse(values);

  if (!parsed.success) {
    return {
      success: false,
      error: "Please fix the highlighted fields.",
      fieldErrors: toFieldErrors(parsed.error),
    };
  }

  const { name, productsCount, preorderWhen, startsAt, endsAt, isActive } =
    parsed.data;

  try {
    await prisma.preorder.update({
      where: { id },
      data: {
        name,
        productsCount,
        preorderWhen,
        startsAt: new Date(startsAt),
        endsAt: endsAt ? new Date(endsAt) : null,
        isActive,
      },
    });
  } catch (error) {
    console.error("Failed to update preorder:", error);
    return {
      success: false,
      error: "Something went wrong while saving changes.",
    };
  }

  revalidatePath("/");
  redirect("/");
}

/** Deletes a preorder by id. Used by the list page's row delete action. */
export async function deletePreorder(id: string): Promise<ActionResult> {
  try {
    await prisma.preorder.delete({ where: { id } });
  } catch (error) {
    console.error("Failed to delete preorder:", error);
    return {
      success: false,
      error: "Something went wrong while deleting the preorder.",
    };
  }

  revalidatePath("/");
  return { success: true };
}

/** Toggles (or explicitly sets) the active status of a preorder. */
export async function setPreorderActive(
  id: string,
  isActive: boolean,
): Promise<ActionResult> {
  try {
    await prisma.preorder.update({
      where: { id },
      data: { isActive },
    });
  } catch (error) {
    console.error("Failed to update preorder status:", error);
    return {
      success: false,
      error: "Something went wrong while updating the status.",
    };
  }

  revalidatePath("/");
  return { success: true };
}

/**
 * Returns a short list of name matches for the search box's suggestions
 * dropdown. Called on every debounced keystroke from a Client Component,
 * so it stays a thin pass-through to the data layer rather than doing any
 * extra work here.
 */
export async function searchPreorderSuggestions(
  query: string,
): Promise<PreorderSuggestion[]> {
  if (!query.trim()) return [];
  return getPreorderSuggestions(query);
}
