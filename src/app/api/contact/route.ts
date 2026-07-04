import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'
import { emailService } from '@/lib/emailService'

const contactSchema = z.object({
  name: z.string().min(2, 'Le nom est requis'),
  email: z.string().email('Email invalide'),
  phone: z.string().optional(),
  subject: z.string().optional(),
  message: z.string().min(10, 'Le message doit contenir au moins 10 caractères'),
  preferredContact: z.enum(['EMAIL', 'WHATSAPP', 'PHONE']).default('EMAIL'),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const validated = contactSchema.parse(body)

    // Sauvegarder dans la base de données
    const message = await prisma.message.create({
      data: {
        name: validated.name,
        email: validated.email,
        phone: validated.phone,
        subject: validated.subject,
        message: validated.message,
        preferredContact: validated.preferredContact,
        status: 'PENDING',
        isRead: false,
      },
    })

    // ✅ Envoyer email de confirmation au client
    await emailService.sendContactConfirmation(
      validated.email,
      validated.name,
      validated.message
    )

    // ✅ Envoyer notification à l'admin
    await emailService.sendAdminNotification('message', {
      name: validated.name,
      email: validated.email,
      subject: validated.subject,
      message: validated.message,
    })

    return NextResponse.json({
      success: true,
      message: 'Message envoyé avec succès',
      data: message,
    })
  } catch (error) {
    // ✅ Gestion des erreurs simplifiée
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { 
          error: 'Validation échouée', 
          details: error.issues.map((issue) => ({
            field: issue.path.join('.'),
            message: issue.message
          }))
        },
        { status: 400 }
      )
    }
    
    console.error('Erreur:', error)
    return NextResponse.json(
      { error: "Erreur lors de l'envoi du message" },
      { status: 500 }
    )
  }
}
