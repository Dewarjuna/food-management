import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, ingredients, description, type, imageUrl } = body

    const food = await prisma.food.create({
      data: {
        name,
        ingredients,
        description,
        type,
        imageUrl: imageUrl || null
      }
    })

    return NextResponse.json(food, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create food' }, 
      { status: 500 }
    )
  }
}