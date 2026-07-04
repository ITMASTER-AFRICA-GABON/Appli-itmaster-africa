import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/authOptions'

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || (session.user as any)?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
    }

    const [messages, devis, commandes, users, revenueResult] = await Promise.all([
      prisma.message.count(),
      prisma.devis.count(),
      prisma.commande.count(),
      prisma.user.count({ where: { role: 'USER' } }),
      prisma.commande.aggregate({
        _sum: {
          total: true,
        },
        where: {
          paymentStatus: 'PAID',
        },
      }),
    ])

    const totalRevenue = revenueResult._sum.total || 0

    return NextResponse.json({
      messages,
      devis,
      commandes,
      users,
      clients: users,
      revenue: totalRevenue,
      revenueChange: 0,
    })
  } catch (error) {
    console.error('Erreur lors du calcul des statistiques admin:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la récupération des statistiques' },
      { status: 500 }
    )
  }
}
