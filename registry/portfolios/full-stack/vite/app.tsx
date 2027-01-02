import { FullStack, fullStackTitle } from '@/components/portfolios/full-stack';
import { PageRouter } from '@/components/portfolios/shared/page-router';

export default function App() {
  return <PageRouter title={fullStackTitle}>{(path) => <FullStack path={path} />}</PageRouter>;
}
