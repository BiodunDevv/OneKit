import { CaseStudy, caseStudyTitle } from '@/components/portfolios/case-study';
import { PageRouter } from '@/components/portfolios/shared/page-router';

export default function App() {
  return <PageRouter title={caseStudyTitle}>{(path) => <CaseStudy path={path} />}</PageRouter>;
}
