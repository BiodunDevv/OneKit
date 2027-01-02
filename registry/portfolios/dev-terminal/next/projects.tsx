import type { Metadata } from 'next';
import {
  DevTerminal,
  devTerminalContent,
  devTerminalTitle,
} from '@/components/portfolios/dev-terminal';
import { PageLink } from '@/components/portfolios/shared/next-link';

export const metadata: Metadata = {
  title: devTerminalTitle('/projects'),
  description: devTerminalContent.words.projectsAbout,
};

export default function Page() {
  return <DevTerminal path="/projects" link={PageLink} />;
}
