import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  findProject,
  SecureDev,
  secureDevContent,
  secureDevTitle,
} from '@/components/portfolios/secure-dev';
import { PageLink } from '@/components/portfolios/shared/next-link';

interface ProjectProps {
  params: Promise<{ slug: string }>;
}

export const generateStaticParams = () => secureDevContent.projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: ProjectProps): Promise<Metadata> {
  const path = `/work/${(await params).slug}`;
  return { title: secureDevTitle(path), description: findProject(path)?.about };
}

export default async function Page({ params }: ProjectProps) {
  const path = `/work/${(await params).slug}`;
  if (!findProject(path)) notFound();
  return <SecureDev path={path} link={PageLink} />;
}
