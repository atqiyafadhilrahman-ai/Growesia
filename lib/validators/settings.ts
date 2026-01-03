
import { z } from "https://esm.sh/zod@^3.22.4";

const phoneRegex = /^(?:\+62|62|0)8[1-9][0-9]{7,10}$/;

export const ProfileSchema = z.object({
  businessName: z.string().min(3, "Nama bisnis minimal 3 karakter"),
  slogan: z.string().max(100, "Slogan terlalu panjang").optional(),
  category: z.enum(["Kuliner", "Fashion", "Jasa", "Retail"]),
  email: z.string().email("Email tidak valid"),
  whatsapp: z.string().regex(phoneRegex, "Format nomor WhatsApp tidak valid (Gunakan 08... atau +62...)"),
  logoUrl: z.string().optional(),
});

export const WorkingHoursSchema = z.object({
  day: z.string(),
  isOpen: z.boolean(),
  openTime: z.string(),
  closeTime: z.string(),
});

export const OperationalSchema = z.object({
  address: z.string().min(5, "Alamat terlalu pendek"),
  mapsUrl: z.string().url("Link Google Maps tidak valid").or(z.string().length(0)),
  workingHours: z.array(WorkingHoursSchema),
});

export type ProfileFormValues = z.infer<typeof ProfileSchema>;
export type OperationalFormValues = z.infer<typeof OperationalSchema>;
