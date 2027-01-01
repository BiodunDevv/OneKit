import type { Metadata } from 'next';
import { Console, consoleContent, consoleTitle } from '@/components/portfolios/console';
import { PageLink } from '@/components/portfolios/shared/next-link';

export const metadata: Metadata = {
  title: consoleTitle('/projects'),
  description: consoleContent.words.projectsAbout,
};

export default function Page() {
  return <Console path="/projects" link={PageLink} />;
}
