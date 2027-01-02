import { PhotoStudio, photoStudioTitle } from '@/components/portfolios/photo-studio';
import { PageRouter } from '@/components/portfolios/shared/page-router';

export default function App() {
  return <PageRouter title={photoStudioTitle}>{(path) => <PhotoStudio path={path} />}</PageRouter>;
}
