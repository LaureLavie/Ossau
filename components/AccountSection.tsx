'use client';

import { useState } from 'react';
import { authClient } from '@/lib/auth-client';
import { errorMessage } from '@/lib/auth-errors';

export function AccountSection() {
  const { data } = authClient.useSession();
  const [deleting, setDeleting] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  return (
    <section className="carte space-y-3">
      <h2 className="text-lg font-bold">Mon compte</h2>
      <p>{data?.user.email}</p>
      <div className="flex flex-wrap gap-3">
        <button
          className="bouton"
          onClick={async () => {
            const { error: failed } = await authClient.signOut();
            if (failed) return setError(errorMessage(failed));
            window.location.assign('/connexion');
          }}
        >
          Se déconnecter
        </button>
        <button className="bouton border-terracotta text-terracotta" onClick={() => setDeleting(!deleting)}>Supprimer le compte</button>
      </div>
      {deleting && (
        <form
          method="post"
          className="space-y-2"
          onSubmit={async (e) => {
            e.preventDefault();
            const { error: failed } = await authClient.deleteUser({ password });
            if (failed) return setError(errorMessage(failed));
            window.location.assign('/inscription');
          }}
        >
          <label className="block">
            Le compte et toute la progression seront effacés. Votre mot de passe :
            <input type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 block min-h-12 w-full rounded-2xl border-2 border-ardoise/30 bg-white px-4" />
          </label>
          <button className="bouton border-terracotta bg-terracotta text-white">Effacer définitivement</button>
        </form>
      )}
      {error && <p role="alert" className="text-terracotta">{error}</p>}
    </section>
  );
}
