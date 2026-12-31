import { redirect } from 'next/navigation';
import { SignInForm } from '@/components/auth/Forms';
import { currentSession } from '@/lib/server/auth';

export default async function Page() {
  if (await currentSession()) redirect('/');
  return <SignInForm />;
}
