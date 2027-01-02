import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  findRoll,
  PhotoStudio,
  photoStudioContent,
  photoStudioTitle,
} from '@/components/portfolios/photo-studio';
import { PageLink } from '@/components/portfolios/shared/next-link';

interface RollProps {
  params: Promise<{ slug: string }>;
}

export const generateStaticParams = () => photoStudioContent.rolls.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: RollProps): Promise<Metadata> {
  const path = `/work/${(await params).slug}`;
  return { title: photoStudioTitle(path), description: findRoll(path)?.about };
}

export default async function Page({ params }: RollProps) {
  const path = `/work/${(await params).slug}`;
  if (!findRoll(path)) notFound();
  return <PhotoStudio path={path} link={PageLink} />;
}
