import { notFound } from 'next/navigation';
import { CategoryScreen } from '@/components/CategoryScreen';
import { CATEGORIES } from '@/lib/storage';
import type { Category } from '@/lib/types';

export const generateStaticParams = () => CATEGORIES.map((categorie) => ({ categorie }));

export default async function Page({ params }: { params: Promise<{ categorie: string }> }) {
  const { categorie } = await params;
  if (!CATEGORIES.includes(categorie as Category)) notFound();
  return <CategoryScreen category={categorie as Category} />;
}
