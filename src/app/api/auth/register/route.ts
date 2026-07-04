import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { hash } from 'bcryptjs'
import { emailService } from '@/lib/emailService'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, password } = body


    if (!name || !email || !password) {
      return NextResponse.json(
        { error: 'Tous les champs sont requis' },
        { status: 400 }
      )
    }

    const normalizedEmail = email.trim().toLowerCase()

    const existingUser = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    })



    if (existingUser) {
      return NextResponse.json(
        { error: 'Cet email est déjà utilisé' },
        { status: 400 }
      )
    }

    const hashedPassword = await hash(password, 12)

const user = await prisma.user.create({
      data: {
        name,
        email: normalizedEmail,
        password: hashedPassword,
        role: 'USER',
      },
    })


    // ✅ Envoyer email de bienvenue
    await emailService.sendWelcomeEmail(normalizedEmail, name)

    // ✅ Envoyer notification à l'admin (corrigé)

    await emailService.sendAdminNotification('inscription', {
      name: user.name,
      email: user.email,
      // Autres données optionnelles
      createdAt: user.createdAt,
    })

    return NextResponse.json({
      success: true,
      message: 'Utilisateur créé avec succès',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    })
  } catch (error) {
    console.error('Erreur inscription:', error)
    return NextResponse.json(
      { error: 'Erreur lors de l\'inscription' },
      { status: 500 }
    )
  }
}
