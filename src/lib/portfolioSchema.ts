// src/lib/portfolioSchema.ts
import { z } from "zod";

export const portfolioSchema = z.object({
  firstName: z.string().min(1, "กรุณากรอกชื่อ"),
  lastName: z.string().min(1, "กรุณากรอกนามสกุล"),
  address: z.string().min(1, "กรุณากรอกที่อยู่"),
  phone: z.string().regex(/^0\d{8,9}$/, "เบอร์โทรไม่ถูกต้อง"),
  school: z.string().min(1, "กรุณากรอกโรงเรียน"),
  gpa: z.number().min(0).max(4),
  talents: z.string().optional(),
  reason: z.string().optional(),
  major: z.string().optional(),
  university: z.string().optional(),
  imageUrl: z.string().url().optional(),
});

export type PortfolioInput = z.infer<typeof portfolioSchema>;
