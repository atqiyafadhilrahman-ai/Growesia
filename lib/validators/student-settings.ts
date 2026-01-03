
import { z } from "https://esm.sh/zod@^3.22.4";

export const StudentProfileSchema = z.object({
  fullName: z.string().min(3, "Nama lengkap minimal 3 karakter"),
  university: z.string().min(3, "Nama universitas minimal 3 karakter"),
  major: z.string().min(2, "Program studi harus diisi"),
  semester: z.string().regex(/^\d+$/, "Semester harus berupa angka"),
  email: z.string().email("Email tidak valid"),
  whatsapp: z.string().regex(/^(?:\+62|62|0)8[1-9][0-9]{7,10}$/, "Format WhatsApp tidak valid"),
  bio: z.string().max(200, "Bio maksimal 200 karakter").optional(),
});

export const PayoutSchema = z.object({
  bankName: z.string().min(2, "Pilih bank utama"),
  accountNumber: z.string().min(5, "Nomor rekening tidak valid"),
  accountHolder: z.string().min(3, "Nama pemilik rekening harus sesuai buku tabungan"),
});

export const AvailabilitySchema = z.object({
  maxClients: z.number().min(1).max(10),
  slots: z.array(z.object({
    day: z.string(),
    isAvailable: z.boolean(),
    startTime: z.string(),
    endTime: z.string(),
  })),
});

export type StudentProfileValues = z.infer<typeof StudentProfileSchema>;
export type PayoutValues = z.infer<typeof PayoutSchema>;
