import { AppMaker, appMakerTitle } from '@/components/portfolios/app-maker';
import { PageRouter } from '@/components/portfolios/shared/page-router';

export default function App() {
  return <PageRouter title={appMakerTitle}>{(path) => <AppMaker path={path} />}</PageRouter>;
}
