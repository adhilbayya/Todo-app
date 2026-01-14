import { z } from "zod";

export const registerSchema = z.object({
  email: z
    .string()
    .min(1, "Enter your email!")
    .email("Invalid Email address")
    .min(5, "email must be atleast 5 characters long")
    .max(255, "Email too long"),

  password: z
    .string()
    .min(1, "Enter your password!")
    .min(10, "Password must be atleast 10 characters long")
    .max(100, "Password too long"),
});

export const loginSchema = z.object({
  email: z.string().min(1, "Enter your email!").email("Invalid email address"),
  password: z.string().min(1, "Password is required!"),
});

export type RegisterSchema = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
