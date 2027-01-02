import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  FullStack,
  findProject,
  fullStackContent,
  fullStackTitle,
} from '@/components/portfolios/full-stack';
import { PageLink } from '@/components/portfolios/shared/next-link';

interface ProjectProps {
  params: Promise<{ slug: string }>;
}

export const generateStaticParams = () => fullStackContent.projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: ProjectProps): Promise<Metadata> {
  const path = `/work/${(await params).slug}`;
  return { title: fullStackTitle(path), description: findProject(path)?.about };
}

export default async function Page({ params }: ProjectProps) {
  const path = `/work/${(await params).slug}`;
  if (!findProject(path)) notFound();
  return <FullStack path={path} link={PageLink} />;
}
