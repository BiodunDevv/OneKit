import type { Metadata } from 'next';
import { Daybreak, daybreakContent, daybreakTitle } from '@/components/portfolios/daybreak';
import { PageLink } from '@/components/portfolios/shared/next-link';

export const metadata: Metadata = {
  title: daybreakTitle('/about'),
  description: daybreakContent.about.headline,
};

export default function Page() {
  return <Daybreak path="/about" link={PageLink} />;
}
