import { FiftyTwo, fiftyTwoTitle } from '@/components/portfolios/fifty-two';
import { PageRouter } from '@/components/portfolios/shared/page-router';

export default function App() {
  return <PageRouter title={fiftyTwoTitle}>{(path) => <FiftyTwo path={path} />}</PageRouter>;
}
