import type { Metadata } from 'next';
import { PixelYard, pixelYardContent, pixelYardTitle } from '@/components/portfolios/pixel-yard';
import { PageLink } from '@/components/portfolios/shared/next-link';

export const metadata: Metadata = {
  title: pixelYardTitle('/about'),
  description: pixelYardContent.about.headline,
};

export default function Page() {
  return <PixelYard path="/about" link={PageLink} />;
}
