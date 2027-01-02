import { AiLab, aiLabTitle } from '@/components/portfolios/ai-lab';
import { PageRouter } from '@/components/portfolios/shared/page-router';

export default function App() {
  return <PageRouter title={aiLabTitle}>{(path) => <AiLab path={path} />}</PageRouter>;
}
