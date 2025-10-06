import { z } from "zod";

export const waitlistSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, { message: "First name is required" })
    .max(100, { message: "First name must be less than 100 characters" }),
  lastName: z
    .string()
    .trim()
    .min(1, { message: "Last name is required" })
    .max(100, { message: "Last name must be less than 100 characters" }),
  email: z
    .string()
    .trim()
    .email({ message: "Invalid email address" })
    .max(255, { message: "Email must be less than 255 characters" }),
  company: z
    .string()
    .trim()
    .max(200, { message: "Company name must be less than 200 characters" })
    .optional(),
  showsPerYear: z
    .enum(["1-10", "11-50", "50+"], {
      errorMap: () => ({ message: "Please select a valid option" }),
    })
    .optional(),
});

export const authSchema = z.object({
  email: z
    .string()
    .trim()
    .email({ message: "Invalid email address" })
    .max(255, { message: "Email must be less than 255 characters" }),
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters" })
    .max(100, { message: "Password must be less than 100 characters" }),
});

export type WaitlistFormData = z.infer<typeof waitlistSchema>;
export type AuthFormData = z.infer<typeof authSchema>;
