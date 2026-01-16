'use server';

import { prisma } from '@/lib/db';
import { checkAdmin } from '@/lib/auth-guard';
import { revalidatePath } from 'next/cache';

// Fetch all pending chickens for Admin Dashboard
export async function getPendingChickens() {
    const isAdmin = await checkAdmin();
    if (!isAdmin) return [];

    try {
        const chickens = await prisma.chicken.findMany({
            where: {
                status: 'PENDING',
            },
            include: {
                owner: true,
                category: true,
                media: true,
            },
            orderBy: {
                updatedAt: 'asc', // Show oldest requests first
            },
        });
        return chickens;
    } catch (error) {
        console.error('Failed to fetch pending chickens:', error);
        return [];
    }
}

// Approve a chicken
export async function approveChicken(id: string) {
    const isAdmin = await checkAdmin();
    if (!isAdmin) {
        return { success: false, message: 'Unauthorized' };
    }

    try {
        await prisma.chicken.update({
            where: { id },
            data: {
                status: 'APPROVED',
                isApproved: true,
            },
        });
        revalidatePath('/admin/dashboard');
        return { success: true, message: 'อนุมัติเรียบร้อยแล้ว' };
    } catch (error) {
        console.error('Failed to approve chicken:', error);
        return { success: false, message: 'เกิดข้อผิดพลาดในการอนุมัติ' };
    }
}

// Reject a chicken
export async function rejectChicken(id: string) {
    const isAdmin = await checkAdmin();
    if (!isAdmin) {
        return { success: false, message: 'Unauthorized' };
    }

    try {
        await prisma.chicken.update({
            where: { id },
            data: {
                status: 'REJECTED',
                isApproved: false,
            },
        });
        revalidatePath('/admin/dashboard');
        return { success: true, message: 'ปฏิเสธคำขอเรียบร้อยแล้ว' };
    } catch (error) {
        console.error('Failed to reject chicken:', error);
        return { success: false, message: 'เกิดข้อผิดพลาดในการปฏิเสธ' };
    }
}
