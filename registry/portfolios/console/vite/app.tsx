import { Console, consoleTitle } from '@/components/portfolios/console';
import { PageRouter } from '@/components/portfolios/shared/page-router';

export default function App() {
  return <PageRouter title={consoleTitle}>{(path) => <Console path={path} />}</PageRouter>;
}
