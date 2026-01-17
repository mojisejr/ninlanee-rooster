// projects/ninlanee/lib/schemas.ts
import { z } from 'zod';

export const chickenSchema = z.object({
  name: z.string().min(2, { message: 'ชื่อต้องมีความยาวอย่างน้อย 2 ตัวอักษร' }),
  categoryId: z.string().min(1, { message: 'กรุณาเลือกหมวดหมู่' }),
  sex: z.enum(['MALE', 'FEMALE']),
  birthDate: z.string().optional(), // รับเป็น string date "YYYY-MM-DD"
  color: z.string().optional(),
  description: z.string().optional(),

  // Phase 2.5: Data Alignment
  weight: z.coerce.number().min(0).optional(),
  wingTag: z.string().optional(),
  breedingFee: z.coerce.number().min(0).optional(),
  operationalStatus: z.string().optional(),
  
  // Relations (Optional for now)
  sireId: z.string().optional(),
  damId: z.string().optional(),

  // Images handled separately, but we might want to validate at least one exists logic elsewhere
});

export type ChickenFormData = z.infer<typeof chickenSchema>;
