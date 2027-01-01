import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  findProject,
  NightShift,
  nightShiftContent,
  nightShiftTitle,
} from '@/components/portfolios/night-shift';
import { PageLink } from '@/components/portfolios/shared/next-link';

interface ProjectProps {
  params: Promise<{ slug: string }>;
}

export const generateStaticParams = () => nightShiftContent.projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: ProjectProps): Promise<Metadata> {
  const path = `/work/${(await params).slug}`;
  return { title: nightShiftTitle(path), description: findProject(path)?.about };
}

export default async function Page({ params }: ProjectProps) {
  const path = `/work/${(await params).slug}`;
  if (!findProject(path)) notFound();
  return <NightShift path={path} link={PageLink} />;
}
