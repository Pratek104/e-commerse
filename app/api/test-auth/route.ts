import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()
    
    const user = await prisma.user.findUnique({
      where: { email }
    })

    if (!user || !user.password) {
      return NextResponse.json({ success: false, message: "User not found" })
    }

    const isCorrectPassword = await bcrypt.compare(password, user.password)

    return NextResponse.json({ 
      success: isCorrectPassword,
      user: isCorrectPassword ? { id: user.id, email: user.email, name: user.name, role: user.role } : null
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 })
  }
}
