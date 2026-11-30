import { z } from "zod";

export const registerValidationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(6, "Name must be at least 6 characters")
    .max(100, "Name cannot exceed 100 characters"),

  email: z
    .email("Please provide a valid email address")
    .transform((email) => email.toLowerCase()),

  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(100, "Password cannot exceed 100 characters"),

  role: z
    .enum(["attendee", "organizer"])
    .default("attendee"),
});
export type RegisterInput = z.input<typeof registerValidationSchema>;
export type RegisterOutput = z.output<typeof registerValidationSchema>;

export const loginValidationSchema = z.object({
  email: z
    .email("Please provide a valid email address")
    .transform((email) => email.toLowerCase()),

  password: z
    .string()
    .min(1, "Password is required")
});

export type loginInput = z.input<typeof loginValidationSchema>
export type loginOutput = z.output<typeof loginValidationSchema>