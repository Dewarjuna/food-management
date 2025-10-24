import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> } // ← Changed to Promise
) {
  try {
    const params = await context.params
    
    console.log('Fetching food with ID:', params.id) // Debug log
    
    const food = await prisma.food.findUnique({
      where: { id: params.id }
    })
    
    if (!food) {
      console.log('Food not found')
      return NextResponse.json(
        { error: 'Food not found' }, 
        { status: 404 }
      )
    }
    
    console.log('Food found:', food)
    return NextResponse.json(food)
    
  } catch (error) {
    console.error('Error fetching food:', error)
    return NextResponse.json(
      { error: 'Failed to fetch food', details: String(error) }, 
      { status: 500 }
    )
  }
}