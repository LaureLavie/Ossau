import Link from 'next/link';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto max-w-md px-4 py-8">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/mascottes/logo.webp" alt="" width={130} height={130} className="mx-auto" />
      <p className="mb-5 text-center font-titre text-2xl font-bold">Ossau &amp; Savoirs</p>
      {children}
      <p className="mt-6 text-center text-sm">
        <Link href="/confidentialite" className="underline">Données et confidentialité</Link>
      </p>
    </main>
  );
}
