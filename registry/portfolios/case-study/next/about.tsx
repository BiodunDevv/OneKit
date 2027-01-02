import type { Metadata } from 'next';
import { CaseStudy, caseStudy, caseStudyTitle } from '@/components/portfolios/case-study';
import { PageLink } from '@/components/portfolios/shared/next-link';

export const metadata: Metadata = {
  title: caseStudyTitle('/about'),
  description: caseStudy.about.headline,
};

export default function Page() {
  return <CaseStudy path="/about" link={PageLink} />;
}
