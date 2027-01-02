import { PageRouter } from '@/components/portfolios/shared/page-router';
import { WebBuilder, webBuilderTitle } from '@/components/portfolios/web-builder';

export default function App() {
  return <PageRouter title={webBuilderTitle}>{(path) => <WebBuilder path={path} />}</PageRouter>;
}
