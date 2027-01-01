import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  Console,
  consoleContent,
  consoleTitle,
  findProject,
} from '@/components/portfolios/console';
import { PageLink } from '@/components/portfolios/shared/next-link';

interface ProjectProps {
  params: Promise<{ slug: string }>;
}

export const generateStaticParams = () => consoleContent.projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: ProjectProps): Promise<Metadata> {
  const path = `/projects/${(await params).slug}`;
  return { title: consoleTitle(path), description: findProject(path)?.about };
}

export default async function Page({ params }: ProjectProps) {
  const path = `/projects/${(await params).slug}`;
  if (!findProject(path)) notFound();
  return <Console path={path} link={PageLink} />;
}
