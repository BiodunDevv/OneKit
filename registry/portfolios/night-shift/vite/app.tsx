import { NightShift, nightShiftTitle } from '@/components/portfolios/night-shift';
import { PageRouter } from '@/components/portfolios/shared/page-router';

export default function App() {
  return <PageRouter title={nightShiftTitle}>{(path) => <NightShift path={path} />}</PageRouter>;
}
