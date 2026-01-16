'use server';

import { prisma } from '@/lib/db';
import { chickenSchema } from '@/lib/schemas';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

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
    
    // Success flow - Revalidate and Redirect
    revalidatePath('/dashboard');
  } catch (error) {
    console.error('Database Error:', error);
    return { success: false, message: 'เกิดข้อผิดพลาดในการบันทึกข้อมูล' };
  }
  
  // Redirect MUST be outside try/catch because it throws an error
  redirect('/dashboard?success=true');
}

export async function getCategories() {
  return await prisma.category.findMany({
    orderBy: { order: 'asc' },
  });
}

export async function getUserChickens() {
    const session = await auth.api.getSession({
        headers: await headers()
    });

    if (!session) {
        return [];
    }

    return await prisma.chicken.findMany({
        where: {
            ownerId: session.user.id,
        },
        include: {
            category: true,
            media: true,
        },
        orderBy: {
            updatedAt: 'desc',
        },
    });
}

export async function deleteChicken(id: string) {
    const session = await auth.api.getSession({
        headers: await headers()
    });

    if (!session) {
        return { success: false, message: 'Unauthorized' };
    }

    try {
        // Verify ownership
        const chicken = await prisma.chicken.findUnique({
            where: { id },
        });

        if (!chicken || chicken.ownerId !== session.user.id) {
            return { success: false, message: 'Permission denied or chicken not found' };
        }

        await prisma.chicken.delete({
            where: { id },
        });

        revalidatePath('/dashboard');
        return { success: true, message: 'ลบข้อมูลสำเร็จ' };
    } catch (error) {
        console.error('Delete Error:', error);
        return { success: false, message: 'เกิดข้อผิดพลาดในการลบข้อมูล' };
    }
}
