import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const params = await context.params
    const body = await request.json()
    const { name, ingredients, description, type, imageUrl } = body

    const food = await prisma.food.update({
      where: { id: params.id },
      data: {
        name,
        ingredients,
        description,
        type,
        imageUrl
      }
    })

    return NextResponse.json(food)
  } catch (error) {
    console.error('Update error:', error)
    return NextResponse.json(
      { error: 'Failed to update food' }, 
      { status: 500 }
    )
  }
}