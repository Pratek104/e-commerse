import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function clearProducts() {
  await prisma.product.deleteMany({})
  console.log('All products deleted')
  await prisma.$disconnect()
}

clearProducts()
