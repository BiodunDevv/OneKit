import type { Metadata } from 'next';
import { FiftyTwo, fiftyTwoContent, fiftyTwoTitle } from '@/components/portfolios/fifty-two';
import { PageLink } from '@/components/portfolios/shared/next-link';

export const metadata: Metadata = {
  title: fiftyTwoTitle('/about'),
  description: fiftyTwoContent.about.headline,
};

export default function Page() {
  return <FiftyTwo path="/about" link={PageLink} />;
}
