import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Casebook, casebook, casebookTitle, findCase } from '@/components/portfolios/casebook';
import { CasebookLink } from '@/components/portfolios/casebook/next-link';

interface CaseProps {
  params: Promise<{ slug: string }>;
}

export const generateStaticParams = () => casebook.cases.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: CaseProps): Promise<Metadata> {
  const path = `/work/${(await params).slug}`;
  return { title: casebookTitle(path), description: findCase(path)?.summary };
}

export default async function Page({ params }: CaseProps) {
  const path = `/work/${(await params).slug}`;
  if (!findCase(path)) notFound();
  return <Casebook path={path} link={CasebookLink} />;
}
