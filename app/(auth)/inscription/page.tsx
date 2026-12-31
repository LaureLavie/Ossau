import { redirect } from 'next/navigation';
import { SignUpForm } from '@/components/auth/Forms';
import { currentSession } from '@/lib/server/auth';

export default async function Page() {
  if (await currentSession()) redirect('/');
  return <SignUpForm />;
}
