import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  Daybreak,
  daybreakContent,
  daybreakTitle,
  findProject,
} from '@/components/portfolios/daybreak';
import { PageLink } from '@/components/portfolios/shared/next-link';

interface ProjectProps {
  params: Promise<{ slug: string }>;
}

export const generateStaticParams = () => daybreakContent.projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: ProjectProps): Promise<Metadata> {
  const path = `/work/${(await params).slug}`;
  return { title: daybreakTitle(path), description: findProject(path)?.about };
}

export default async function Page({ params }: ProjectProps) {
  const path = `/work/${(await params).slug}`;
  if (!findProject(path)) notFound();
  return <Daybreak path={path} link={PageLink} />;
}
