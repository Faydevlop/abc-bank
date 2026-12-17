import * as z from "zod";

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must have minimum 2 characters")
    .max(8, "Name must have maximum 8 characters"),

  email: z.string().trim().toLowerCase().pipe(z.email("Invalid email address")),

  userName: z.string().trim().min(3, "Username must have minimum 3 characters"),

  password: z.string().min(6, "Password must have minimum 8 characters"),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email("Invalid email address")),
  password: z.string().min(1, "password is required"),
});
