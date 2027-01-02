import type { Metadata } from 'next';
import { AiLab, aiLabContent, aiLabTitle } from '@/components/portfolios/ai-lab';
import { PageLink } from '@/components/portfolios/shared/next-link';

export const metadata: Metadata = {
  title: aiLabTitle('/about'),
  description: aiLabContent.about.headline,
};

export default function Page() {
  return <AiLab path="/about" link={PageLink} />;
}
