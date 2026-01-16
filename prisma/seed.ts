import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const CATEGORIES = [
  { name: 'พ่อพันธุ์', description: 'Sire (Breeder Male)', order: 1 },
  { name: 'แม่พันธุ์', description: 'Dam (Breeder Female)', order: 2 },
  { name: 'ไก่หนุ่ม', description: 'Young Male', order: 3 },
  { name: 'ลูกไก่', description: 'Chick', order: 4 },
  { name: 'ไก่โชว์', description: 'Showcase', order: 5 },
]

async function main() {
  console.log('🌱 Starting seed...')

  for (const cat of CATEGORIES) {
    const category = await prisma.category.upsert({
      where: { name: cat.name },
      update: {
        order: cat.order,
        description: cat.description,
      },
      create: {
        name: cat.name,
        description: cat.description,
        order: cat.order,
      },
    })
    console.log(`✅ Upserted category: ${category.name}`)
  }

  console.log('🌱 Seeding finished.')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
