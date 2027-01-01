import type { Metadata } from 'next';
import { FiftyTwo, fiftyTwoContent, fiftyTwoTitle } from '@/components/portfolios/fifty-two';
import { PageLink } from '@/components/portfolios/shared/next-link';

export const metadata: Metadata = {
  title: fiftyTwoTitle('/releases'),
  description: fiftyTwoContent.words.releasesAbout,
};

export default function Page() {
  return <FiftyTwo path="/releases" link={PageLink} />;
}
