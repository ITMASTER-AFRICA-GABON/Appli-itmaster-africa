import { Resend } from 'resend'

const RESEND_API_KEY = process.env.RESEND_API_KEY

// Évite un crash au moment de l’évaluation si la clé est absente
export const resend = RESEND_API_KEY ? new Resend(RESEND_API_KEY) : undefined

export const EMAIL_CONFIG = {
  from: process.env.EMAIL_FROM || 'contact@itmaster-africa.com',
  admin: process.env.EMAIL_TO || 'admin@itmaster-africa.com',
}


