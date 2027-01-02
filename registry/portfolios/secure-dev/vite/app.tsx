import { SecureDev, secureDevTitle } from '@/components/portfolios/secure-dev';
import { PageRouter } from '@/components/portfolios/shared/page-router';

export default function App() {
  return <PageRouter title={secureDevTitle}>{(path) => <SecureDev path={path} />}</PageRouter>;
}
