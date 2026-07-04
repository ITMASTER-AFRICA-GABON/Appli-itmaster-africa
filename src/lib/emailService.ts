import { resend, EMAIL_CONFIG } from './email'
import { WelcomeEmail } from '@/emails/templates/WelcomeEmail'
import { DevisConfirmationEmail } from '@/emails/templates/DevisConfirmationEmail'
import { ContactConfirmationEmail } from '@/emails/templates/ContactConfirmationEmail'
import { AdminNotificationEmail } from '@/emails/templates/AdminNotificationEmail'

const canSendEmail = !!process.env.RESEND_API_KEY
const resendInstance = canSendEmail ? resend : undefined

export const emailService = {
  // Email de bienvenue
  async sendWelcomeEmail(to: string, name: string) {
    if (!resendInstance) return null

    try {
      const { data, error } = await resendInstance.emails.send({
        from: EMAIL_CONFIG.from,
        to: [to],
        subject: 'Bienvenue chez ITMASTER-AFRICA',
        react: WelcomeEmail({ name, email: to }),
      })

      if (error) {
        console.error('Erreur envoi email bienvenue:', error)
        return null
      }

      return data
    } catch (error) {
      console.error('Erreur envoi email bienvenue:', error)
      return null
    }
  },

  // Email confirmation devis
  async sendDevisConfirmation(to: string, data: any) {
    if (!resendInstance) return null

    try {
      const { data: result, error } = await resendInstance.emails.send({
        from: EMAIL_CONFIG.from,
        to: [to],
        subject: 'Confirmation de votre devis',
        react: DevisConfirmationEmail({
          name: data.clientName,
          reference: data.reference,
          serviceType: data.serviceType,
          description: data.description,
          budget: data.budget,
        }),
      })

      if (error) {
        console.error('Erreur envoi email devis:', error)
        return null
      }

      return result
    } catch (error) {
      console.error('Erreur envoi email devis:', error)
      return null
    }
  },

  // Email confirmation contact
  async sendContactConfirmation(to: string, name: string, message: string) {
    if (!resendInstance) return null

    try {
      const { data: result, error } = await resendInstance.emails.send({
        from: EMAIL_CONFIG.from,
        to: [to],
        subject: 'Nous avons reçu votre message',
        react: ContactConfirmationEmail({ name, message }),
      })

      if (error) {
        console.error('Erreur envoi email contact:', error)
        return null
      }

      return result
    } catch (error) {
      console.error('Erreur envoi email contact:', error)
      return null
    }
  },

  // Email notification admin
  async sendAdminNotification(type: 'message' | 'devis' | 'commande' | 'inscription', data: any) {
    if (!resendInstance) return null

    try {
      const subjectMap = {
        message: '📧 Nouveau message reçu',
        devis: '📄 Nouvelle demande de devis',
        commande: '🛒 Nouvelle commande',
        inscription: '👤 Nouvelle inscription utilisateur',
      } as const

      const { data: result, error } = await resendInstance.emails.send({
        from: EMAIL_CONFIG.from,
        to: [EMAIL_CONFIG.admin],
        subject: subjectMap[type] || 'Nouvelle notification',
        react: AdminNotificationEmail({ type, data }),
      })

      if (error) {
        console.error('Erreur envoi email admin:', error)
        return null
      }

      return result
    } catch (error) {
      console.error('Erreur envoi email admin:', error)
      return null
    }
  },
}

