import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AiLab, aiLabContent, aiLabTitle, findProject } from '@/components/portfolios/ai-lab';
import { PageLink } from '@/components/portfolios/shared/next-link';

interface ProjectProps {
  params: Promise<{ slug: string }>;
}

export const generateStaticParams = () => aiLabContent.projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: ProjectProps): Promise<Metadata> {
  const path = `/work/${(await params).slug}`;
  return { title: aiLabTitle(path), description: findProject(path)?.about };
}

export default async function Page({ params }: ProjectProps) {
  const path = `/work/${(await params).slug}`;
  if (!findProject(path)) notFound();
  return <AiLab path={path} link={PageLink} />;
}
