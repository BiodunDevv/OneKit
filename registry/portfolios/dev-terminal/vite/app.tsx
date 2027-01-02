import { DevTerminal, devTerminalTitle } from '@/components/portfolios/dev-terminal';
import { PageRouter } from '@/components/portfolios/shared/page-router';

export default function App() {
  return <PageRouter title={devTerminalTitle}>{(path) => <DevTerminal path={path} />}</PageRouter>;
}
