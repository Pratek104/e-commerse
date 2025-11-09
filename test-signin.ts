import bcrypt from 'bcryptjs'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function testSignIn() {
  const email = 'test@example.com'
  const password = 'test123'
  
  const user = await prisma.user.findUnique({
    where: { email }
  })
  
  if (!user || !user.password) {
    console.log('User not found or no password')
    return
  }
  
  const isCorrectPassword = await bcrypt.compare(password, user.password)
  
  console.log('User:', {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role
  })
  console.log('Password match:', isCorrectPassword)
  
  await prisma.$disconnect()
}

testSignIn()
