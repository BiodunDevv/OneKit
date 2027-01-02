import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  DualSkill,
  dualSkillContent,
  dualSkillTitle,
  findProject,
} from '@/components/portfolios/dual-skill';
import { PageLink } from '@/components/portfolios/shared/next-link';

interface ProjectProps {
  params: Promise<{ slug: string }>;
}

export const generateStaticParams = () => dualSkillContent.projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: ProjectProps): Promise<Metadata> {
  const path = `/work/${(await params).slug}`;
  return { title: dualSkillTitle(path), description: findProject(path)?.line };
}

export default async function Page({ params }: ProjectProps) {
  const path = `/work/${(await params).slug}`;
  if (!findProject(path)) notFound();
  return <DualSkill path={path} link={PageLink} />;
}
