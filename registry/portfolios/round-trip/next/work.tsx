import type { Metadata } from 'next';
import { RoundTrip, roundTripContent, roundTripTitle } from '@/components/portfolios/round-trip';
import { PageLink } from '@/components/portfolios/shared/next-link';

export const metadata: Metadata = {
  title: roundTripTitle('/work'),
  description: roundTripContent.words.workAbout,
};

export default function Page() {
  return <RoundTrip path="/work" link={PageLink} />;
}
