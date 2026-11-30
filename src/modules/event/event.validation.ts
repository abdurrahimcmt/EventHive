import { z } from "zod";
import type { EventAutoField } from "../../types";

export const createEventValidationSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Title is required"),

  description: z
    .string()
    .trim()
    .min(1, "Description is required"),

  category: z
    .string()
    .trim()
    .min(1, "Category is required"),

  date: z.iso.datetime({
    error: "Please provide a valid ISO date-time",
  }),

  location: z
    .string()
    .trim()
    .min(1, "Location is required"),

  total_seats: z
    .number()
    .int("Total seats must be an integer")
    .positive("Total seats must be greater than 0"),

  price: z
    .number()
    .min(0, "Price cannot be negative"),
});
export type createEventInput = z.input<typeof createEventValidationSchema>;

export type createEventOutput = z.output<typeof createEventValidationSchema> & EventAutoField;
