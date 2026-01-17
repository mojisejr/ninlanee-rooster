import { PrismaClient, Sex, Status } from '@prisma/client'

const prisma = new PrismaClient()

// ----------------------------------------------------------------------
// Constants & Mock Data
// ----------------------------------------------------------------------

const CATEGORIES = [
  { name: 'พ่อพันธุ์หลัก', description: 'Master Sire (Breeder Male)', order: 1 },
  { name: 'แม่พันธุ์หลัก', description: 'Master Dam (Breeder Female)', order: 2 },
  { name: 'ไก่หนุ่มดาวรุ่ง', description: 'Rising Star Male', order: 3 },
  { name: 'ไก่สาวดาวรุ่ง', description: 'Rising Star Female', order: 4 },
  { name: 'ลูกไก่', description: 'Chicks', order: 5 },
]

const MOCK_USERS = [
  { name: 'ลุงสมหมาย ฟาร์ม', email: 'sommai@farm.mock', farmName: 'สมหมาย ฟาร์มไก่ชน' },
  { name: 'เสี่ยเปี๊ยก สายกัด', email: 'piak@farm.mock', farmName: 'ซุ้มเปี๊ยกสั่งลุย' },
  { name: 'เจ๊สวย พารวย', email: 'suay@farm.mock', farmName: 'ฟาร์มเจ๊สวย' },
  { name: 'บังดุล คนเลี้ยงไก่', email: 'dul@farm.mock', farmName: 'บังดุล ไก่แข้งทอง' },
]

const THAI_CHICKEN_NAMES = [
  'เจ้าทองคำ', 'เจ้าแดงเดือด', 'พยัคฆ์ขาว', 'มังกรหยก', 'เพชรฆาต',
  'สายฟ้าฟาด', 'ขุนศึก', 'นินจา', 'รถถัง', 'ยอดขุนพล',
  'สาวน้อยร้อยล้าน', 'แม่พลอย', 'ถุงทอง', 'สร้อยเพชร', 'แม่มะลิ',
  'หงส์แดง', 'นางพญา', 'ทับทิมสยาม', 'แม่บัว', 'เจ้าหญิง'
]

const COLORS = [
  'เหลืองหางขาว', 'ประดู่หางดำ', 'เขียวพาลี', 'เทาทอง', 'ลายดอกอ้อย',
  'ขาวชี', 'แดงกด', 'เทากวาง', 'นกกรด', 'ทองแดง'
]

// ----------------------------------------------------------------------
// Helper Functions
// ----------------------------------------------------------------------

const getRandomItem = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)]

// Generate consistent Picsum URL based on ID
const getMockImageUrl = (seed: string, type: 'portrait' | 'landscape' | 'square' = 'square') => {
  const width = type === 'landscape' ? 800 : type === 'portrait' ? 600 : 800
  const height = type === 'landscape' ? 600 : type === 'portrait' ? 800 : 800
  return `https://picsum.photos/seed/${seed}/${width}/${height}`
}

const generateMicrochip = () => `MC-${Math.floor(Math.random() * 1000000).toString().padStart(6, '0')}`

// ----------------------------------------------------------------------
// Main Seeding Logic
// ----------------------------------------------------------------------

async function main() {
  console.log('🌱 Starting The Heavy Seed for Ninlanee...')

  // 1. Clean Database (Delete chickens first due to FK constraints)
  console.log('🧹 Cleaning old data...')
  try {
    await prisma.media.deleteMany()
    await prisma.chicken.deleteMany()
    await prisma.category.deleteMany()
    // Note: We keep Users to preserve Admin, but we will create/update mock users
  } catch (error) {
    console.warn('⚠️ Warning during cleanup (might be empty DB):', error)
  }

  // 2. Seed Categories
  console.log('📦 Seeding Categories...')
  const categoriesMap = new Map<string, string>() // Name -> ID
  for (const cat of CATEGORIES) {
    const result = await prisma.category.upsert({
      where: { name: cat.name },
      update: { order: cat.order, description: cat.description },
      create: cat,
    })
    categoriesMap.set(cat.name, result.id)
  }

  // 3. Seed/Get Mock Users
  console.log('👤 Seeding Mock Users...')
  const usersMap: string[] = [] // List of User IDs
  
  // Try to find existing Admin (Your Account)
  const adminUser = await prisma.user.findFirst({
    where: { role: 'ADMIN' }
  })
  if (adminUser) {
    usersMap.push(adminUser.id)
    console.log(`   -> Found Admin: ${adminUser.name}`)
  }

  // Create Mock Farmers
  for (const u of MOCK_USERS) {
    const user = await prisma.user.upsert({
      where: { email: u.email },
      update: {},
      create: {
        ...u,
        role: 'USER',
        onboardingCompleted: true,
      }
    })
    usersMap.push(user.id)
  }

  // 4. Seeding Chickens (Generational Layering)
  console.log('🐔 Seeding Chicken Lineage...')

  // Layer 1: Grandparents (G1)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const g1Chickens: any[] = []
  for (let i = 0; i < 8; i++) {
    const sex = i % 2 === 0 ? Sex.MALE : Sex.FEMALE
    const name = `G1-${getRandomItem(THAI_CHICKEN_NAMES)}`
    
    const chicken = await prisma.chicken.create({
      data: {
        name,
        sex,
        color: getRandomItem(COLORS),
        status: Status.APPROVED,
        isApproved: true,
        isCertified: true,
        certNo: `NLF-G1-${i+1}`,
        microchip: generateMicrochip(),
        description: 'ไก่ระดับตำนาน ต้นสายเลือดแชมป์',
        ownerId: getRandomItem(usersMap),
        categoryId: categoriesMap.get(sex === Sex.MALE ? 'พ่อพันธุ์หลัก' : 'แม่พันธุ์หลัก')!,
        birthDate: new Date('2020-01-01'),
        weight: 2.8 + Math.random(),
        wingTag: `G1-TAG-${i + 1}`,
        breedingFee: sex === Sex.MALE ? 100000 : undefined,
        operationalStatus: 'RETIRED',
      }
    })
    
    // Add Main Image
    await prisma.media.create({
      data: {
        url: getMockImageUrl(chicken.id, 'square'),
        isMain: true,
        chickenId: chicken.id
      }
    })
    
    g1Chickens.push(chicken)
  }
  console.log(`   -> Created ${g1Chickens.length} Grandparents (G1)`)

  // Layer 2: Parents (G2)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const g2Chickens: any[] = []
  for (let i = 0; i < 12; i++) {
    const sex = i % 2 === 0 ? Sex.MALE : Sex.FEMALE
    // Randomly link to G1 Sires and Dams
    const possibleSires = g1Chickens.filter(c => c.sex === Sex.MALE)
    const possibleDams = g1Chickens.filter(c => c.sex === Sex.FEMALE)
    const sire = possibleSires.length > 0 ? getRandomItem(possibleSires) : null
    const dam = possibleDams.length > 0 ? getRandomItem(possibleDams) : null

    const chicken = await prisma.chicken.create({
      data: {
        name: `G2-${getRandomItem(THAI_CHICKEN_NAMES)}`,
        sex,
        color: getRandomItem(COLORS),
        status: Status.APPROVED,
        isApproved: true,
        isCertified: true, // Some Certified
        certNo: `NLF-G2-${i+1}`,
        microchip: generateMicrochip(),
        description: 'พ่อพันธุ์แม่พันธุ์ชั้นเยี่ยม ผลงานเข้าตา',
        ownerId: getRandomItem(usersMap),
        categoryId: categoriesMap.get(sex === Sex.MALE ? 'พ่อพันธุ์หลัก' : 'แม่พันธุ์หลัก')!,
        sireId: sire?.id,
        damId: dam?.id,
        birthDate: new Date('2022-06-15'),
        weight: 2.6 + Math.random(),
        wingTag: `G2-TAG-${i + 1}`,
        breedingFee: sex === Sex.MALE ? 50000 : undefined,
        operationalStatus: 'BREEDING',
      }
    })

     // Add Media (Mix Landscape/Portrait)
     await prisma.media.create({
        data: {
          url: getMockImageUrl(chicken.id, i % 2 === 0 ? 'landscape' : 'portrait'),
          isMain: true,
          chickenId: chicken.id
        }
      })

    g2Chickens.push(chicken)
  }
  console.log(`   -> Created ${g2Chickens.length} Parents (G2)`)

  // Layer 3: The Stars (G3 - Current Generation)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const g3Chickens: any[] = []
  for (let i = 0; i < 30; i++) {
    const sex = Math.random() > 0.5 ? Sex.MALE : Sex.FEMALE
    const possibleSires = g2Chickens.filter(c => c.sex === Sex.MALE)
    const possibleDams = g2Chickens.filter(c => c.sex === Sex.FEMALE)
    const sire = possibleSires.length > 0 ? getRandomItem(possibleSires) : null
    const dam = possibleDams.length > 0 ? getRandomItem(possibleDams) : null

    // Mix Statuses
    const statusRoll = Math.random()
    let status: Status = Status.PENDING
    let isApproved = false
    let categoryName = 'ไก่หนุ่มดาวรุ่ง'

    if (statusRoll > 0.7) {
        status = Status.APPROVED
        isApproved = true
    } else if (statusRoll < 0.1) {
        status = Status.REJECTED
    }

    if (sex === Sex.FEMALE) categoryName = 'ไก่สาวดาวรุ่ง'
    if (Math.random() > 0.8) categoryName = 'ลูกไก่'

    const chicken = await prisma.chicken.create({
      data: {
        name: getRandomItem(THAI_CHICKEN_NAMES),
        sex,
        color: getRandomItem(COLORS),
        status,
        isApproved,
        microchip: Math.random() > 0.5 ? generateMicrochip() : null, // Some have chip
        description: 'ไก่รุ่นใหม่ อนาคตไกล พร้อมย้ายค่าย',
        ownerId: getRandomItem(usersMap), // Link to Admin or Mock User
        weight: 2.3 + Math.random(),
        wingTag: `G3-TAG-${i + 1}`,
        breedingFee: sex === Sex.MALE ? 8000 : undefined,
        operationalStatus: Math.random() > 0.8 ? 'SOLD' : 'READY',
        categoryId: categoriesMap.get(categoryName)!,
        sireId: sire?.id,
        damId: dam?.id,
        birthDate: new Date('2024-01-20'),
      }
    })

    // Random Media Count (0-3 images)
    const imageCount = Math.floor(Math.random() * 4)
    if (imageCount > 0) {
        // Main Image
        await prisma.media.create({
            data: {
              url: getMockImageUrl(`${chicken.id}-main`, 'square'),
              isMain: true,
              chickenId: chicken.id
            }
        })
        // Gallery Images
        for (let j = 1; j < imageCount; j++) {
            await prisma.media.create({
                data: {
                  url: getMockImageUrl(`${chicken.id}-${j}`, 'landscape'),
                  isMain: false,
                  chickenId: chicken.id
                }
            })
        }
    }

    g3Chickens.push(chicken)
  }
  console.log(`   -> Created ${g3Chickens.length} Offering/New Generation (G3)`)

  console.log('✅ Seeding Completed Successfully!')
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
