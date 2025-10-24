import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const foods = await prisma.food.findMany({
      orderBy: { createdAt: 'desc' }
    })
    return NextResponse.json(foods)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch foods' }, 
      { status: 500 }
    )
  }
}