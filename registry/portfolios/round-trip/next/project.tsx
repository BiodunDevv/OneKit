import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  findProject,
  RoundTrip,
  roundTripContent,
  roundTripTitle,
} from '@/components/portfolios/round-trip';
import { PageLink } from '@/components/portfolios/shared/next-link';

interface ProjectProps {
  params: Promise<{ slug: string }>;
}

export const generateStaticParams = () => roundTripContent.projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: ProjectProps): Promise<Metadata> {
  const path = `/work/${(await params).slug}`;
  return { title: roundTripTitle(path), description: findProject(path)?.about };
}

export default async function Page({ params }: ProjectProps) {
  const path = `/work/${(await params).slug}`;
  if (!findProject(path)) notFound();
  return <RoundTrip path={path} link={PageLink} />;
}
