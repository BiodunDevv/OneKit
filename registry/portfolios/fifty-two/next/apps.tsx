import type { Metadata } from 'next';
import { FiftyTwo, fiftyTwoContent, fiftyTwoTitle } from '@/components/portfolios/fifty-two';
import { PageLink } from '@/components/portfolios/shared/next-link';

export const metadata: Metadata = {
  title: fiftyTwoTitle('/apps'),
  description: fiftyTwoContent.words.appsAbout,
};

export default function Page() {
  return <FiftyTwo path="/apps" link={PageLink} />;
}
