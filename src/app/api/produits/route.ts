// src/app/api/produits/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const category = searchParams.get('category')
    const isActive = searchParams.get('isActive') !== 'false'

    const produits = await prisma.produit.findMany({
      where: {
        isActive,
        ...(category && { category: category as any }),
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(produits)
  } catch (error) {
    return NextResponse.json(
      { error: "Erreur lors de la récupération des produits" },
      { status: 500 }
    )
  }
}