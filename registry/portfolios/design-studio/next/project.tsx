import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  DesignStudio,
  designStudioContent,
  designStudioTitle,
  findProject,
} from '@/components/portfolios/design-studio';
import { PageLink } from '@/components/portfolios/shared/next-link';

interface ProjectProps {
  params: Promise<{ slug: string }>;
}

export const generateStaticParams = () =>
  designStudioContent.projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: ProjectProps): Promise<Metadata> {
  const path = `/work/${(await params).slug}`;
  return { title: designStudioTitle(path), description: findProject(path)?.about };
}

export default async function Page({ params }: ProjectProps) {
  const path = `/work/${(await params).slug}`;
  if (!findProject(path)) notFound();
  return <DesignStudio path={path} link={PageLink} />;
}
