import { Casebook, casebookTitle } from '@/components/portfolios/casebook';
import { PageRouter } from '@/components/portfolios/shared/page-router';

export default function App() {
  return <PageRouter title={casebookTitle}>{(path) => <Casebook path={path} />}</PageRouter>;
}
