import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  findYardProject,
  PixelYard,
  pixelYardContent,
  pixelYardTitle,
} from '@/components/portfolios/pixel-yard';
import { PageLink } from '@/components/portfolios/shared/next-link';

interface ProjectProps {
  params: Promise<{ slug: string }>;
}

export const generateStaticParams = () => pixelYardContent.projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: ProjectProps): Promise<Metadata> {
  const path = `/projects/${(await params).slug}`;
  return { title: pixelYardTitle(path), description: findYardProject(path)?.about };
}

export default async function Page({ params }: ProjectProps) {
  const path = `/projects/${(await params).slug}`;
  if (!findYardProject(path)) notFound();
  return <PixelYard path={path} link={PageLink} />;
}
