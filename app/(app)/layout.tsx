import { redirect } from 'next/navigation';
import { AppProvider } from '@/components/AppProvider';
import { currentSession } from '@/lib/server/auth';

/** Tout ce qui est dans (app) exige un compte. */
export default async function Layout({ children }: { children: React.ReactNode }) {
  const session = await currentSession();
  if (!session) redirect('/connexion');
  return <AppProvider key={session.user.id}>{children}</AppProvider>;
}
