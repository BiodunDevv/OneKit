import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  DevTerminal,
  devTerminalContent,
  devTerminalTitle,
  findProject,
} from '@/components/portfolios/dev-terminal';
import { PageLink } from '@/components/portfolios/shared/next-link';

interface ProjectProps {
  params: Promise<{ slug: string }>;
}

export const generateStaticParams = () => devTerminalContent.projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: ProjectProps): Promise<Metadata> {
  const path = `/projects/${(await params).slug}`;
  return { title: devTerminalTitle(path), description: findProject(path)?.about };
}

export default async function Page({ params }: ProjectProps) {
  const path = `/projects/${(await params).slug}`;
  if (!findProject(path)) notFound();
  return <DevTerminal path={path} link={PageLink} />;
}
