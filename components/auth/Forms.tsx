'use client';

import Link from 'next/link';
import { useState } from 'react';
import { authClient } from '@/lib/auth-client';
import { errorMessage, type AuthError } from '@/lib/auth-errors';
import { PASSWORD_MAX, PASSWORD_MIN, passwordProblem } from '@/lib/password';

function Field({ label, name, type, autoComplete }: { label: string; name: string; type: string; autoComplete: string }) {
  const [shown, setShown] = useState(false);
  return (
    <div>
      <label htmlFor={name} className="font-bold">{label}</label>
      <input
        id={name}
        name={name}
        type={shown ? 'text' : type}
        autoComplete={autoComplete}
        required
        maxLength={type === 'password' ? PASSWORD_MAX : 254}
        className="mt-1 block min-h-12 w-full rounded-2xl border-2 border-ardoise/30 bg-white px-4"
      />
      {type === 'password' && (
        <button type="button" className="mt-1 cursor-pointer text-sm underline" aria-pressed={shown} onClick={() => setShown(!shown)}>
          {shown ? 'Masquer' : 'Afficher'}
        </button>
      )}
    </div>
  );
}

/** Gère l'envoi, l'attente et l'affichage des erreurs. */
function Form({ title, button, onSubmit, children, footer }: {
  title: string;
  button: string;
  onSubmit: (data: FormData) => Promise<string | null>;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  return (
    <form
      className="carte space-y-4"
      /* method="post" : sans JavaScript, le mot de passe n'apparaît pas dans l'adresse. */
      method="post"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setError(null);
        try {
          setError(await onSubmit(new FormData(e.currentTarget)));
        } catch {
          setError('Connexion impossible. Vérifiez votre accès à Internet.');
        }
        setBusy(false);
      }}
    >
      <h1 className="text-2xl font-bold">{title}</h1>
      {children}
      {error && <p role="alert" className="rounded-2xl border-2 border-terracotta bg-terracotta/10 p-3">{error}</p>}
      <button className="bouton-principal w-full" disabled={busy}>{busy ? 'Un instant…' : button}</button>
      {footer}
    </form>
  );
}

const text = (data: FormData, key: string) => String(data.get(key) ?? '');
const failure = (error: AuthError | null) => (error ? errorMessage(error) : null);
/* Rechargement complet : aucune donnée d'une session précédente ne reste en mémoire. */
const enter = () => window.location.assign('/');

export function SignInForm() {
  return (
    <Form
      title="Connexion"
      button="Se connecter"
      onSubmit={async (data) => {
        const { error } = await authClient.signIn.email({ email: text(data, 'email'), password: text(data, 'password') });
        if (error) return failure(error);
        enter();
        return null;
      }}
      footer={
        <div className="space-y-2 text-center">
          <p><Link href="/mot-de-passe-oublie" className="underline">Mot de passe oublié ?</Link></p>
          <p>Pas encore de compte ? <Link href="/inscription" className="font-bold underline">S’inscrire</Link></p>
        </div>
      }
    >
      <Field label="Adresse e-mail du parent" name="email" type="email" autoComplete="email" />
      <Field label="Mot de passe" name="password" type="password" autoComplete="current-password" />
    </Form>
  );
}

export function SignUpForm() {
  return (
    <Form
      title="Créer un compte parent"
      button="S’inscrire"
      onSubmit={async (data) => {
        const password = text(data, 'password');
        const problem = passwordProblem(password);
        if (problem) return problem;
        if (password !== text(data, 'confirm')) return 'Les deux mots de passe sont différents.';
        const email = text(data, 'email');
        const { error } = await authClient.signUp.email({ email, password, name: 'Parent', consent: data.get('consent') === 'on' });
        if (error) return failure(error);
        enter();
        return null;
      }}
      footer={<p className="text-center">Déjà inscrit ? <Link href="/connexion" className="font-bold underline">Se connecter</Link></p>}
    >
      <Field label="Adresse e-mail du parent" name="email" type="email" autoComplete="email" />
      <Field label={`Mot de passe (${PASSWORD_MIN} caractères minimum, lettres et chiffres)`} name="password" type="password" autoComplete="new-password" />
      <Field label="Confirmez le mot de passe" name="confirm" type="password" autoComplete="new-password" />
      <label className="flex items-start gap-3">
        <input type="checkbox" name="consent" required className="mt-1 h-6 w-6 shrink-0 accent-sapin" />
        <span>Je suis le parent ou le responsable légal de l’enfant et j’accepte l’enregistrement de sa progression, comme décrit dans la page <Link href="/confidentialite" className="underline">Données et confidentialité</Link>.</span>
      </label>
    </Form>
  );
}

export function ForgotForm() {
  const [sent, setSent] = useState(false);
  if (sent) {
    return (
      <div className="carte space-y-3" role="status">
        <p>Si un compte existe avec cette adresse, un lien de réinitialisation vient d’être envoyé. Pensez à regarder les courriers indésirables.</p>
        <Link href="/connexion" className="bouton w-full">Retour à la connexion</Link>
      </div>
    );
  }
  return (
    <Form
      title="Mot de passe oublié"
      button="Recevoir un lien"
      onSubmit={async (data) => {
        const { error } = await authClient.requestPasswordReset({ email: text(data, 'email'), redirectTo: '/reinitialiser' });
        if (error) return failure(error);
        setSent(true);
        return null;
      }}
      footer={<p className="text-center"><Link href="/connexion" className="underline">Retour à la connexion</Link></p>}
    >
      <Field label="Adresse e-mail du parent" name="email" type="email" autoComplete="email" />
    </Form>
  );
}

export function ResetForm({ token }: { token?: string }) {
  const [done, setDone] = useState(false);
  if (!token || done) {
    return (
      <div className="carte space-y-3" role="status">
        <p>{done ? 'Votre mot de passe est changé. Les autres appareils ont été déconnectés.' : errorMessage({ code: 'INVALID_TOKEN' })}</p>
        <Link href={done ? '/connexion' : '/mot-de-passe-oublie'} className="bouton w-full">{done ? 'Se connecter' : 'Nouveau lien'}</Link>
      </div>
    );
  }
  return (
    <Form
      title="Nouveau mot de passe"
      button="Enregistrer"
      onSubmit={async (data) => {
        const password = text(data, 'password');
        const problem = passwordProblem(password);
        if (problem) return problem;
        if (password !== text(data, 'confirm')) return 'Les deux mots de passe sont différents.';
        const { error } = await authClient.resetPassword({ newPassword: password, token });
        if (error) return failure(error);
        setDone(true);
        return null;
      }}
    >
      <Field label="Nouveau mot de passe" name="password" type="password" autoComplete="new-password" />
      <Field label="Confirmez le mot de passe" name="confirm" type="password" autoComplete="new-password" />
    </Form>
  );
}
