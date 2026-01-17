'use server';

import { prisma } from '@/lib/db';
import { chickenSchema } from '@/lib/schemas';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { deleteFiles } from './storage';
import { ChickenFormData } from '@/lib/schemas';
import { checkAdmin } from '@/lib/auth-guard';

export async function createChicken(formData: unknown, imageUrls: string[]) {
  const session = await auth.api.getSession({
    headers: await headers()
  });

  if (!session) {
    return { success: false, message: 'Unauthorized' };
  }

  // Admin-only restriction
  const isAdmin = await checkAdmin();
  if (!isAdmin) {
    return { success: false, message: 'Admin access required' };
  }

  const validatedFields = chickenSchema.safeParse(formData);

  if (!validatedFields.success) {
    return {
      success: false,
      message: 'Validation failed',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { name, categoryId, sex, birthDate, color, description, sireId, damId, weight, wingTag, breedingFee, operationalStatus } = validatedFields.data;

  try {
    const chicken = await prisma.chicken.create({
      data: {
        name,
        categoryId,
        sex,
        birthDate: birthDate ? new Date(birthDate) : undefined,
        color,
        description,
        weight,
        wingTag,
        breedingFee,
        operationalStatus,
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

export async function updateChicken(id: string, formData: unknown, imageUrls: string[]) {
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

  const { name, categoryId, sex, birthDate, color, description, sireId, damId, weight, wingTag, breedingFee, operationalStatus } = validatedFields.data;

  try {
    const currentChicken = await prisma.chicken.findUnique({
      where: { id },
      include: { media: true }
    });

    if (!currentChicken || currentChicken.ownerId !== session.user.id) {
      return { success: false, message: 'Permission denied' };
    }

    // Identify removed images to delete from Storage
    const newUrlSet = new Set(imageUrls);
    const removedMedia = currentChicken.media.filter(m => !newUrlSet.has(m.url));
    const removedPaths = removedMedia.map(m => {
        const parts = m.url.split('/chickens/');
        return parts.length > 1 ? parts[1] : null;
    }).filter(p => p !== null) as string[];

    if (removedPaths.length > 0) {
        await deleteFiles(removedPaths);
    }

    await prisma.$transaction(async (tx) => {
      // Update basic info
      await tx.chicken.update({
        where: { id },
        data: {
          name,
          categoryId,
          sex,
          birthDate: birthDate ? new Date(birthDate) : undefined,
          color,
          description,
          weight,
          wingTag,
          breedingFee,
          operationalStatus,
          sireId: sireId || null,
          damId: damId || null,
          status: 'PENDING', // Reset status to PENDING on edit? Or keep as is? Let's reset to ensure it's re-verified if critical info changes. Or maybe 'DRAFT' if we had draft. Let's keep existing status or maybe set to PENDING. Design decision: Let's set to PENDING.
        },
      });

      // Update media (Delete all re-create strategy for simplicity and order)
      await tx.media.deleteMany({ where: { chickenId: id } });
      
      if (imageUrls.length > 0) {
        await tx.media.createMany({
          data: imageUrls.map((url, index) => ({
            chickenId: id,
            url,
            isMain: index === 0,
          })),
        });
      }
    });

    revalidatePath('/dashboard');
    revalidatePath(`/registry/edit/${id}`);
  } catch (error) {
    console.error('Update Error:', error);
    return { success: false, message: 'เกิดข้อผิดพลาดในการแก้ไขข้อมูล' };
  }

  redirect('/dashboard?updated=true');
}

export async function getChickenById(id: string) {
  const session = await auth.api.getSession({
      headers: await headers()
  });

  if (!session) return null;

  const chicken = await prisma.chicken.findUnique({
    where: { id },
    include: {
      media: true,
      sire: { include: { media: true } },
      dam: { include: { media: true } },
    },
  });

  if (!chicken || chicken.ownerId !== session.user.id) return null;

  return chicken;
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
            include: { media: true },
        });

        if (!chicken || chicken.ownerId !== session.user.id) {
            return { success: false, message: 'Permission denied or chicken not found' };
        }

        // Delete files from storage
        const filePaths = chicken.media.map(m => {
             // URL format: .../storage/v1/object/public/chickens/folder/file
             // We need: folder/file
             // Split by bucket name 'chickens'
             const parts = m.url.split('/chickens/');
             return parts.length > 1 ? parts[1] : null;
        }).filter(p => p !== null) as string[];
        
        await deleteFiles(filePaths);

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

export async function searchChickens(query: string, sex?: 'MALE' | 'FEMALE') {
  if (!query || query.length < 2) return [];
  
  return await prisma.chicken.findMany({
      where: {
          name: {
              contains: query,
              mode: 'insensitive',
          },
          ...(sex && { sex }),
          status: 'APPROVED', // Only approved chickens can be parents? Or generally available ones? Let's say any for now, or maybe only approved ones to encourage registry?
          // Actually, let's allow finding any chicken for now, maybe filter by isApproved if we want "official" linkage. 
          // For now, let's keep it open or maybe just public ones? 
          // Let's assume all chickens in the system can be searched to link parents.
      },
      include: {
          media: {
              where: { isMain: true },
              take: 1
          }
      },
      take: 5,
  });
}
