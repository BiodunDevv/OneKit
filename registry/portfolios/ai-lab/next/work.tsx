import type { Metadata } from 'next';
import { AiLab, aiLabContent, aiLabTitle } from '@/components/portfolios/ai-lab';
import { PageLink } from '@/components/portfolios/shared/next-link';

export const metadata: Metadata = {
  title: aiLabTitle('/work'),
  description: aiLabContent.words.workAbout,
};

export default function Page() {
  return <AiLab path="/work" link={PageLink} />;
}
