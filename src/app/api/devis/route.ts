import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/authOptions'
import { emailService } from '@/lib/emailService'

async function requireAdmin() {
  const session = await getServerSession(authOptions)
  if (!session || (session.user as any)?.role !== 'ADMIN') {
    return null
  }
  return session
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const session = await getServerSession(authOptions)

    const { clientName, clientEmail, clientPhone, serviceType, description, budget } = body

    if (!clientName || !clientEmail || !serviceType || !description) {
      return NextResponse.json({ error: 'Champs requis manquants' }, { status: 400 })
    }

    const reference = `DEV-${Date.now()}-${Math.floor(Math.random() * 1000)}`

    const devis = await prisma.devis.create({
      data: {
        reference,
        clientName,
        clientEmail,
        clientPhone: clientPhone || null,
        serviceType,
        description,
        budget: budget ? parseFloat(budget) : null,
        status: 'PENDING',
        userId: (session?.user as any)?.id || null,
      },
    })

    // Envoyer email de confirmation au client
    try {
      await emailService.sendDevisConfirmation(clientEmail, {
        clientName,
        reference,
        serviceType,
        description,
        budget,
      })

      await emailService.sendAdminNotification('devis', {
        clientName,
        clientEmail,
        serviceType,
        description,
        budget,
      })
    } catch (emailError) {
      // Les emails échouent silencieusement (RESEND_API_KEY peut ne pas être configuré)
      console.warn('Email non envoyé (RESEND_API_KEY peut manquer):', emailError)
    }

    return NextResponse.json({
      success: true,
      message: 'Devis créé avec succès',
      data: devis,
    })
  } catch (error) {
    console.error('Erreur POST /api/devis:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la création du devis' },
      { status: 500 }
    )
  }
}

// Admin: lister tous les devis
export async function GET(req: NextRequest) {
  const session = await requireAdmin()
  if (!session) {
    return NextResponse.json({ error: 'Accès refusé' }, { status: 403 })
  }

  try {
    const devis = await prisma.devis.findMany({
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(devis)
  } catch (error) {
    console.error('Erreur GET /api/devis:', error)
    return NextResponse.json({ error: 'Erreur lors de la récupération des devis' }, { status: 500 })
  }
}

// Admin: mettre à jour le statut d'un devis
export async function PUT(req: NextRequest) {
  const session = await requireAdmin()
  if (!session) {
    return NextResponse.json({ error: 'Accès refusé' }, { status: 403 })
  }

  try {
    const body = await req.json()
    const { id, status } = body

    if (!id || !status) {
      return NextResponse.json({ error: 'id et status sont requis' }, { status: 400 })
    }

    const devis = await prisma.devis.update({
      where: { id },
      data: { status },
    })

    return NextResponse.json({ success: true, data: devis })
  } catch (error) {
    console.error('Erreur PUT /api/devis:', error)
    return NextResponse.json({ error: 'Erreur lors de la mise à jour du devis' }, { status: 500 })
  }
}
