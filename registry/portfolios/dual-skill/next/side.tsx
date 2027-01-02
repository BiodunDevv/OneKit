import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  DualSkill,
  dualSkillContent,
  dualSkillTitle,
  findSide,
} from '@/components/portfolios/dual-skill';
import { PageLink } from '@/components/portfolios/shared/next-link';

interface SideProps {
  params: Promise<{ side: string }>;
}

export const generateStaticParams = () => dualSkillContent.sides.map(({ id }) => ({ side: id }));

export async function generateMetadata({ params }: SideProps): Promise<Metadata> {
  const path = `/${(await params).side}`;
  return { title: dualSkillTitle(path), description: findSide(path)?.intro };
}

export default async function Page({ params }: SideProps) {
  const path = `/${(await params).side}`;
  if (!findSide(path)) notFound();
  return <DualSkill path={path} link={PageLink} />;
}
