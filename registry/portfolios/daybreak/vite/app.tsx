import { Daybreak, daybreakTitle } from '@/components/portfolios/daybreak';
import { PageRouter } from '@/components/portfolios/shared/page-router';

export default function App() {
  return <PageRouter title={daybreakTitle}>{(path) => <Daybreak path={path} />}</PageRouter>;
}
