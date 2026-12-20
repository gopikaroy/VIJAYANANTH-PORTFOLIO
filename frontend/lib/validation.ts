import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters for your name.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address is too long."),
  message: z
    .string()
    .trim()
    .min(12, "Please tell me a bit more about your project (at least 12 characters).")
    .max(3000, "Message must be 3000 characters or fewer."),
  company: z.string().max(0, "Invalid submission.").optional().default(""),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
