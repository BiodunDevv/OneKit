import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  AppMaker,
  appMakerContent,
  appMakerTitle,
  findApp,
} from '@/components/portfolios/app-maker';
import { PageLink } from '@/components/portfolios/shared/next-link';

interface AppProps {
  params: Promise<{ slug: string }>;
}

export const generateStaticParams = () => appMakerContent.apps.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: AppProps): Promise<Metadata> {
  const path = `/apps/${(await params).slug}`;
  return { title: appMakerTitle(path), description: findApp(path)?.about };
}

export default async function Page({ params }: AppProps) {
  const path = `/apps/${(await params).slug}`;
  if (!findApp(path)) notFound();
  return <AppMaker path={path} link={PageLink} />;
}
