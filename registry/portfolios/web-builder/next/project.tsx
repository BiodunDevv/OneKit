import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageLink } from '@/components/portfolios/shared/next-link';
import {
  findYardProject,
  WebBuilder,
  webBuilderContent,
  webBuilderTitle,
} from '@/components/portfolios/web-builder';

interface ProjectProps {
  params: Promise<{ slug: string }>;
}

export const generateStaticParams = () => webBuilderContent.projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: ProjectProps): Promise<Metadata> {
  const path = `/projects/${(await params).slug}`;
  return { title: webBuilderTitle(path), description: findYardProject(path)?.about };
}

export default async function Page({ params }: ProjectProps) {
  const path = `/projects/${(await params).slug}`;
  if (!findYardProject(path)) notFound();
  return <WebBuilder path={path} link={PageLink} />;
}
