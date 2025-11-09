import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function testAuth() {
  const user = await prisma.user.findUnique({
    where: { email: 'test@example.com' }
  })
  
  console.log('User found:', user)
  
  if (user && user.password) {
    const isValid = await bcrypt.compare('test123', user.password)
    console.log('Password valid:', isValid)
  }
  
  await prisma.$disconnect()
}

testAuth()
