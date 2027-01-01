import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  FiftyTwo,
  fiftyTwoContent,
  fiftyTwoTitle,
  findApp,
} from '@/components/portfolios/fifty-two';
import { PageLink } from '@/components/portfolios/shared/next-link';

interface AppProps {
  params: Promise<{ slug: string }>;
}

export const generateStaticParams = () => fiftyTwoContent.apps.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: AppProps): Promise<Metadata> {
  const path = `/apps/${(await params).slug}`;
  return { title: fiftyTwoTitle(path), description: findApp(path)?.about };
}

export default async function Page({ params }: AppProps) {
  const path = `/apps/${(await params).slug}`;
  if (!findApp(path)) notFound();
  return <FiftyTwo path={path} link={PageLink} />;
}
