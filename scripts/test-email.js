
const { Resend } = require('resend');

const resend = new Resend(process.env.RESEND_API_KEY);

async function testEmail() {
  try {
    const { data, error } = await resend.emails.send({
      from: 'ITMASTER-AFRICA <onboarding@resend.dev>',
      to: ['votre-email@test.com'],
      subject: 'Test Email',
      html: '<h1>Test réussi !</h1><p>Votre système d\'emails fonctionne correctement.</p>',
    });

    if (error) {
      console.error('Erreur:', error);
    } else {
      console.log('Email envoyé avec succès:', data);
    }
  } catch (error) {
    console.error('Erreur:', error);
  }
}

testEmail();
