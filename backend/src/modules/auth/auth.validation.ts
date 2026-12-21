import { z } from "zod";

export const passwordSchema = z
  .string()
  .min(15, "Password must contain at least 15 characters")
  .max(128, "Password must not exceed 128 characters");

export const registerSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Full name must contain at least 2 characters")
    .max(100),
  email: z
    .string()
    .trim()
    .email("Invalid email address")
    .max(255)
    .transform((email) => email.toLowerCase()),
  password: passwordSchema,
});

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .email()
    .max(255)
    .transform((email) => email.toLowerCase()),
  password: z.string().min(1, "Password is required").max(128),
}); 

export type RegisterInput = z.infer<typeof registerSchema>;

export type LoginInput = z.infer<typeof loginSchema>;
