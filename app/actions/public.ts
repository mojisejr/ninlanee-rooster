'use server';

import { prisma } from '@/lib/db';
import { Prisma } from '@prisma/client';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { checkAdmin } from '@/lib/auth-guard';

/**
 * Get platform statistics for homepage
 */
export async function getPlatformStats() {
  try {
    const [totalChickens, totalFarms] = await Promise.all([
      prisma.chicken.count({
        where: { isApproved: true },
      }),
      prisma.user.count({
        where: {
          chickens: {
            some: {
              isApproved: true,
            },
          },
        },
      }),
    ]);

    return {
      totalChickens,
      totalFarms,
    };
  } catch (error) {
    console.error('Failed to fetch platform stats:', error);
    return { totalChickens: 0, totalFarms: 0 };
  }
}

/**
 * Get categories with their top approved chickens for showcase
 */
export async function getShowcaseCategories() {
  try {
    const categories = await prisma.category.findMany({
      where: {
        chickens: {
          some: {
            isApproved: true,
          },
        },
      },
      include: {
        chickens: {
          where: {
            isApproved: true,
          },
          take: 10,
          orderBy: {
            createdAt: 'desc',
          },
          include: {
            media: {
              where: {
                isMain: true,
              },
              take: 1,
            },
            owner: {
              select: {
                name: true,
                farmName: true,
              },
            },
          },
        },
      },
      orderBy: {
        order: 'asc',
      },
    });

    return categories;
  } catch (error) {
    console.error('Failed to fetch showcase categories:', error);
    return [];
  }
}

export type ShowcaseFilter = {
  page?: number;
  limit?: number;
  categoryId?: string;
  search?: string;
  sex?: 'MALE' | 'FEMALE';
};

/**
 * Get paginated chickens for showcase page with filters
 */
export async function getShowcaseChickens(filters: ShowcaseFilter = {}) {
  const { 
    page = 1, 
    limit = 12, 
    categoryId, 
    search, 
    sex 
  } = filters;
  
  const skip = (page - 1) * limit;

  try {
    const whereClause: Prisma.ChickenWhereInput = {
      isApproved: true,
    };

    if (categoryId && categoryId !== 'all') {
      whereClause.categoryId = categoryId;
    }


    if (search) {
      whereClause.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { certNo: { contains: search, mode: 'insensitive' } },
        { owner: { farmName: { contains: search, mode: 'insensitive' } } },
      ];
    }

    const [chickens, total] = await Promise.all([
      prisma.chicken.findMany({
        where: whereClause,
        take: limit,
        skip: skip,
        orderBy: {
          createdAt: 'desc',
        },
        include: {
          media: {
            where: { isMain: true },
            take: 1,
          },
          owner: {
            select: {
              name: true,
              farmName: true,
            },
          },
          category: true,
        },
      }),
      prisma.chicken.count({
        where: whereClause,
      }),
    ]);

    return {
      chickens,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
    };
  } catch (error) {
    console.error('Failed to fetch showcase chickens:', error);
    return { chickens: [], total: 0, totalPages: 0, currentPage: 1 };
  }
}

/**
 * Get full chicken detail with 3-generation pedigree
 * Only returns approved chickens unless viewer is admin or owner
 */
export async function getChickenDetail(id: string) {
  try {
    const chicken = await prisma.chicken.findUnique({
      where: { id },
      include: {
        media: true,
        category: true,
        owner: {
          select: {
            name: true,
            farmName: true,
            image: true,
            phone: true,
          }
        },
        // Level 2: Parents
        sire: {
          include: {
            media: { where: { isMain: true }, take: 1 },
            // Level 3: Grandparents (Sire side)
            sire: { select: { id: true, name: true, media: { where: { isMain: true }, take: 1 } } },
            dam: { select: { id: true, name: true, media: { where: { isMain: true }, take: 1 } } },
          }
        },
        dam: {
          include: {
            media: { where: { isMain: true }, take: 1 },
            // Level 3: Grandparents (Dam side)
            sire: { select: { id: true, name: true, media: { where: { isMain: true }, take: 1 } } },
            dam: { select: { id: true, name: true, media: { where: { isMain: true }, take: 1 } } },
          }
        }
      }
    });

    if (!chicken) {
      return null;
    }

    // Check if chicken is approved
    if (!chicken.isApproved) {
      // Allow access only to admin or owner
      const session = await auth.api.getSession({
        headers: await headers()
      });
      
      const isAdmin = await checkAdmin();
      const isOwner = session?.user?.id === chicken.ownerId;
      
      if (!isAdmin && !isOwner) {
        return null; // Hide unapproved chicken from public
      }
    }

    return chicken;
  } catch (error) {
    console.error('Failed to fetch chicken detail:', error);
    return null;
  }
}
