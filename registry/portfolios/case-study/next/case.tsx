import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CaseStudy, caseStudy, caseStudyTitle, findCase } from '@/components/portfolios/case-study';
import { PageLink } from '@/components/portfolios/shared/next-link';

interface CaseProps {
  params: Promise<{ slug: string }>;
}

export const generateStaticParams = () => caseStudy.cases.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: CaseProps): Promise<Metadata> {
  const path = `/work/${(await params).slug}`;
  return { title: caseStudyTitle(path), description: findCase(path)?.summary };
}

export default async function Page({ params }: CaseProps) {
  const path = `/work/${(await params).slug}`;
  if (!findCase(path)) notFound();
  return <CaseStudy path={path} link={PageLink} />;
}
