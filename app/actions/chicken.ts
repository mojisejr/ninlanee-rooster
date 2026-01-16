'use server';

import { prisma } from '@/lib/db';
import { chickenSchema } from '@/lib/schemas';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

export async function createChicken(formData: any, imageUrls: string[]) {
  const session = await auth.api.getSession({
    headers: await headers()
  });

  if (!session) {
    return { success: false, message: 'Unauthorized' };
  }

  const validatedFields = chickenSchema.safeParse(formData);

  if (!validatedFields.success) {
    return {
      success: false,
      message: 'Validation failed',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { name, categoryId, sex, birthDate, color, description, sireId, damId } = validatedFields.data;

  try {
    const chicken = await prisma.chicken.create({
      data: {
        name,
        categoryId,
        sex,
        birthDate: birthDate ? new Date(birthDate) : undefined,
        color,
        description,
        ownerId: session.user.id,
        sireId: sireId || null,
        damId: damId || null,
        media: {
          create: imageUrls.map((url, index) => ({
            url,
            isMain: index === 0, // รูปแรกเป็นรูปหลัก
          })),
        },
      },
    });

    return { success: true, message: 'ลงทะเบียนไก่สำเร็จ', chickenId: chicken.id };
  } catch (error) {
    console.error('Database Error:', error);
    return { success: false, message: 'เกิดข้อผิดพลาดในการบันทึกข้อมูล' };
  }
}

export async function getCategories() {
  return await prisma.category.findMany({
    orderBy: { order: 'asc' },
  });
}
