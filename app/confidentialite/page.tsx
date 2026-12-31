import Link from 'next/link';

export default function Page() {
  return (
    <main className="mx-auto max-w-2xl space-y-3 px-4 py-8">
      <h1 className="text-2xl font-bold">Données et confidentialité</h1>
      <p><strong>Modèle à compléter avant l’ouverture au public.</strong> Responsable du traitement : [nom et adresse de contact].</p>
      <p>Nous enregistrons l’adresse e-mail du parent, un mot de passe chiffré (empreinte), le prénom ou pseudo de chaque enfant, sa classe, sa mascotte, ses réglages et sa progression. Pour la sécurité des connexions, l’adresse IP et le navigateur sont aussi conservés.</p>
      <p>Ces données servent uniquement au fonctionnement du jeu. Pas de publicité, pas de revente. Seul un cookie de connexion est utilisé.</p>
      <p>Hébergement : [hébergeur], base de données Neon [région], envoi des e-mails par Gmail (Google). Les signes en LSF sont chargés depuis Wikimedia Commons, qui reçoit alors l’adresse IP de l’appareil.</p>
      <p>Vous pouvez supprimer le compte et toutes ses données depuis l’espace parent. Pour toute autre demande (accès, correction), écrivez à [contact]. Vous pouvez aussi saisir la CNIL.</p>
      <p><Link href="/" className="underline">Retour</Link></p>
    </main>
  );
}
