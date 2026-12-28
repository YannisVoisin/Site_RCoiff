import { Resend } from 'resend';

export async function sendTestEmail() {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    throw new Error('RESEND_API_KEY manquante dans .env');
  }

  const resend = new Resend(apiKey);

  const { data, error } = await resend.emails.send({
    from: 'onboarding@resend.dev',
    to: 'noahdepagne@gmail.com',
    subject: 'Hello World',
    html: '<p>Congrats on sending your <strong>first email</strong>!</p>',
  });

  if (error) {
    console.error('Erreur Resend :', error);
    return { success: false, error };
  }

  return { success: true, data };
}