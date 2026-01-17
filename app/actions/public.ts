'use server';

import { prisma } from '@/lib/db';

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
