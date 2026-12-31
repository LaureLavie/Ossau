import 'server-only';

/** Envoi par Resend (https://resend.com). En développement, le lien s'affiche dans le terminal. */
export async function sendEmail(to: string, subject: string, text: string) {
  const key = process.env.RESEND_API_KEY;
  if (key) {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: process.env.EMAIL_FROM, to, subject, text }),
    });
    if (!response.ok) console.error(`E-mail non envoyé (${response.status})`);
    return;
  }
  /* Un lien de réinitialisation ne doit jamais finir dans les journaux d'un site en ligne. */
  if (process.env.NODE_ENV !== 'production' || process.env.EMAIL_LOG_LINKS === '1') {
    console.log(`[e-mail de test] à ${to} — ${subject}\n${text}`);
  } else {
    console.error('E-mail non envoyé : RESEND_API_KEY manque.');
  }
}
