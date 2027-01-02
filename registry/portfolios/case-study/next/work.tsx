import type { Metadata } from 'next';
import { CaseStudy, caseStudy, caseStudyTitle } from '@/components/portfolios/case-study';
import { PageLink } from '@/components/portfolios/shared/next-link';

export const metadata: Metadata = {
  title: caseStudyTitle('/work'),
  description: caseStudy.words.casesAbout,
};

export default function Page() {
  return <CaseStudy path="/work" link={PageLink} />;
}
