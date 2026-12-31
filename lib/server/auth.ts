import 'server-only';
import { betterAuth } from 'better-auth';
import { APIError } from 'better-auth/api';
import { nextCookies } from 'better-auth/next-js';
import { headers } from 'next/headers';
import { after } from 'next/server';
import { PASSWORD_MAX, PASSWORD_MIN } from '@/lib/password';
import { db } from './db';
import { sendEmail } from './email';

function createAuth() {
  const { BETTER_AUTH_SECRET: secret, BETTER_AUTH_URL: baseURL } = process.env;
  /* Sans adresse fixe, les liens envoyés par e-mail pourraient être détournés. */
  if (!secret || secret.length < 32 || !baseURL) throw new Error('BETTER_AUTH_SECRET (32 caractères) et BETTER_AUTH_URL sont obligatoires.');

  return betterAuth({
    secret,
    baseURL,
    database: db(),
    user: {
      additionalFields: { consent: { type: 'boolean', required: true, input: true } },
      deleteUser: { enabled: true },
    },
    databaseHooks: {
      user: {
        create: {
          before: async (user) => {
            if ((user as { consent?: boolean }).consent !== true) {
              throw new APIError('BAD_REQUEST', { code: 'CONSENT_REQUIRED', message: 'Consent required' });
            }
          },
        },
      },
    },
    emailAndPassword: {
      enabled: true,
      minPasswordLength: PASSWORD_MIN,
      maxPasswordLength: PASSWORD_MAX,
      resetPasswordTokenExpiresIn: 60 * 60,
      revokeSessionsOnPasswordReset: true,
      sendResetPassword: async ({ user, url }) => {
        /* Envoi après la réponse : sa durée ne révèle pas si le compte existe. */
        after(() => sendEmail(user.email, 'Ossau & Savoirs : nouveau mot de passe', `Pour choisir un nouveau mot de passe (lien valable 1 heure) :\n${url}\n\nSi vous n’avez rien demandé, ignorez ce message.`));
      },
    },
    session: { expiresIn: 60 * 60 * 24 * 30, updateAge: 60 * 60 * 24 },
    rateLimit: {
      enabled: true,
      storage: 'database',
      window: 60,
      max: 100,
      customRules: {
        '/sign-in/email': { window: 60, max: 5 },
        '/sign-up/email': { window: 60, max: 3 },
        '/request-password-reset': { window: 300, max: 3 },
        '/reset-password': { window: 300, max: 5 },
        '/delete-user': { window: 300, max: 5 },
      },
    },
    plugins: [nextCookies()],
  });
}

let instance: ReturnType<typeof createAuth> | undefined;
export const auth = () => (instance ??= createAuth());

/** Session vérifiée en base, ou null. */
export async function currentSession() {
  const requestHeaders = await headers();
  return auth().api.getSession({ headers: requestHeaders });
}
