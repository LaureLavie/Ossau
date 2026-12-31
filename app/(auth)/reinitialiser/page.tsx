import { ResetForm } from '@/components/auth/Forms';

export default async function Page({ searchParams }: { searchParams: Promise<{ token?: string; error?: string }> }) {
  const { token, error } = await searchParams;
  return <ResetForm token={error ? undefined : token} />;
}
