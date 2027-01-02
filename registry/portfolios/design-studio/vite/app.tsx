import { DesignStudio, designStudioTitle } from '@/components/portfolios/design-studio';
import { PageRouter } from '@/components/portfolios/shared/page-router';

export default function App() {
  return (
    <PageRouter title={designStudioTitle}>{(path) => <DesignStudio path={path} />}</PageRouter>
  );
}
