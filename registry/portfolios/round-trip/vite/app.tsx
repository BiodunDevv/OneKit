import { RoundTrip, roundTripTitle } from '@/components/portfolios/round-trip';
import { PageRouter } from '@/components/portfolios/shared/page-router';

export default function App() {
  return <PageRouter title={roundTripTitle}>{(path) => <RoundTrip path={path} />}</PageRouter>;
}
