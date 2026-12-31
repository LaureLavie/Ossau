import 'server-only';
import nodemailer from 'nodemailer';

const isTrue = (value: string | undefined) => value?.trim().toLowerCase() === 'true';
const isFalse = (value: string | undefined) => value?.trim().toLowerCase() === 'false';

/** Envoi par SMTP (Gmail par défaut). Sans identifiants, le lien s'affiche dans le terminal en développement. */
export async function sendEmail(to: string, subject: string, text: string) {
  const user = process.env.EMAIL_USERNAME?.trim();
  /* Google affiche le mot de passe d'application avec des espaces : on les retire. */
  const pass = process.env.EMAIL_PASSWORD?.replace(/\s/g, '');

  if (user && pass) {
    const port = Number(process.env.EMAIL_PORT) || 587;
    const secure = isTrue(process.env.EMAIL_SSL_TLS) || port === 465;
    const transport = nodemailer.createTransport({
      host: process.env.EMAIL_SERVER?.trim() || 'smtp.gmail.com',
      port,
      secure,
      /* Jamais de mot de passe en clair sur le réseau, sauf demande explicite (serveur de test local). */
      requireTLS: !secure && !isFalse(process.env.EMAIL_STARTTLS),
      auth: { user, pass },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    });
    try {
      await transport.sendMail({ from: process.env.EMAIL_FROM || user, to, subject, text });
    } catch (error) {
      /* Le code d'erreur suffit au diagnostic et ne contient ni adresse ni lien. */
      const { code, responseCode } = error as { code?: string; responseCode?: number };
      console.error(`E-mail non envoyé (${code ?? 'erreur'} ${responseCode ?? ''})`);
    }
    return;
  }

  /* Un lien de réinitialisation ne doit jamais finir dans les journaux d'un site en ligne. */
  if (process.env.NODE_ENV !== 'production' || process.env.EMAIL_LOG_LINKS === '1') {
    console.log(`[e-mail de test] à ${to} — ${subject}\n${text}`);
  } else {
    console.error('E-mail non envoyé : EMAIL_USERNAME ou EMAIL_PASSWORD manque.');
  }
}
