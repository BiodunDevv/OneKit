import type { Metadata } from 'next';
import {
  DevTerminal,
  devTerminalContent,
  devTerminalTitle,
} from '@/components/portfolios/dev-terminal';
import { PageLink } from '@/components/portfolios/shared/next-link';

export const metadata: Metadata = {
  title: devTerminalTitle('/about'),
  description: devTerminalContent.about.headline,
};

export default function Page() {
  return <DevTerminal path="/about" link={PageLink} />;
}
