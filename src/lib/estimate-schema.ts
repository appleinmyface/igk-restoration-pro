import { z } from "zod";

// Shared, browser-safe validation for the estimate request form.
export const estimateRequestSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(120),
  phone: z
    .string()
    .trim()
    .min(7)
    .max(30)
    .regex(/^[0-9+()\-.\s]+$/, "Enter a valid phone number.")
    .refine(
      (value) => /^(?:1)?[2-9]\d{2}[2-9]\d{6}$/.test(value.replace(/\D/g, "")),
      "Enter a valid 10-digit US phone number.",
    ),
  serviceNeeded: z.string().trim().min(1, "Choose the service you need.").max(120),
  cityOrZip: z.string().trim().min(2, "Enter your city or ZIP code.").max(80),
  description: z
    .string()
    .trim()
    .min(5, "Briefly describe what you need help with (at least 5 characters).")
    .max(1000),
  website: z.string().max(200).default(""),
  sourcePath: z
    .string()
    .max(200)
    .regex(/^\/(?!\/)[^?#]*$/)
    .default("/contact"),
  marketingSmsConsent: z.boolean(),
  serviceSmsConsent: z.boolean(),
});

export type EstimateRequestInput = z.infer<typeof estimateRequestSchema>;
