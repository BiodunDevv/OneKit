import type { Metadata } from 'next';
import { Console, consoleContent, consoleTitle } from '@/components/portfolios/console';
import { PageLink } from '@/components/portfolios/shared/next-link';

export const metadata: Metadata = {
  title: consoleTitle('/about'),
  description: consoleContent.about.headline,
};

export default function Page() {
  return <Console path="/about" link={PageLink} />;
}
