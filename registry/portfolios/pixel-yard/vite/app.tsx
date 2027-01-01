import { PixelYard, pixelYardTitle } from '@/components/portfolios/pixel-yard';
import { PageRouter } from '@/components/portfolios/shared/page-router';

export default function App() {
  return <PageRouter title={pixelYardTitle}>{(path) => <PixelYard path={path} />}</PageRouter>;
}
