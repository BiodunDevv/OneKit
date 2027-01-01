import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  ContactSheet,
  contactSheetContent,
  contactSheetTitle,
  findRoll,
} from '@/components/portfolios/contact-sheet';
import { PageLink } from '@/components/portfolios/shared/next-link';

interface RollProps {
  params: Promise<{ slug: string }>;
}

export const generateStaticParams = () => contactSheetContent.rolls.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: RollProps): Promise<Metadata> {
  const path = `/work/${(await params).slug}`;
  return { title: contactSheetTitle(path), description: findRoll(path)?.about };
}

export default async function Page({ params }: RollProps) {
  const path = `/work/${(await params).slug}`;
  if (!findRoll(path)) notFound();
  return <ContactSheet path={path} link={PageLink} />;
}
