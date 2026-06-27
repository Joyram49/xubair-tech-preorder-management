import { z } from "zod";

export const preorderFormSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Name is required.")
      .max(120, "Name must be 120 characters or fewer."),
    productsCount: z.coerce
      .number()
      .int("Must be a whole number.")
      .min(1, "Must cover at least 1 product."),
    preorderWhen: z.enum(["out_of_stock", "regardless_of_stock"]),
    startsAt: z
      .string()
      .min(1, "Start date is required.")
      .refine((value) => !Number.isNaN(new Date(value).getTime()), {
        message: "Enter a valid date and time.",
      })
      .refine((value) => new Date(value) > new Date(), {
        message: "Start date must be in the future.",
      }),
    endsAt: z
      .string()
      .optional()
      .refine((value) => !value || !Number.isNaN(new Date(value).getTime()), {
        message: "Enter a valid date and time.",
      }),
    isActive: z.boolean(),
  })
  .refine(
    (data) => !data.endsAt || new Date(data.endsAt) > new Date(data.startsAt),
    {
      message: "End date must be after the start date.",
      path: ["endsAt"],
    },
  );

export type PreorderFormValues = z.input<typeof preorderFormSchema>;
export type PreorderFormParsed = z.output<typeof preorderFormSchema>;
