import { z } from "zod";

// Shared, browser-safe validation for the estimate request form.
export const estimateRequestSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  phone: z
    .string()
    .trim()
    .min(7)
    .max(30)
    .regex(/^[0-9+()\-.\s]+$/, "Enter a valid phone number"),
  serviceNeeded: z.string().trim().min(1).max(120),
  cityOrZip: z.string().trim().min(2).max(80),
  description: z.string().trim().min(5).max(1000),
  marketingSmsConsent: z.boolean(),
  serviceSmsConsent: z.boolean(),
});

export type EstimateRequestInput = z.infer<typeof estimateRequestSchema>;
