import { z } from "zod";

export const inquiryTypeSchema = z.enum(["project", "general", "partnership"]);

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(120),
  email: z.string().trim().email("Enter a valid email address.").max(254),
  phone: z.string().trim().max(60).optional().default(""),
  organization: z.string().trim().max(160).optional().default(""),
  inquiryType: inquiryTypeSchema,
  message: z.string().trim().min(10, "Please add a little more detail.").max(5000),
});

export const careerSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(60).optional().default(""),
  area: z.string().trim().min(2).max(160),
  location: z.string().trim().max(160).optional().default(""),
  message: z.string().trim().min(10).max(4000),
});

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character] ?? character;
  });
}
