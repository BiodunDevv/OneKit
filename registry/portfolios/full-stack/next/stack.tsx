import type { Metadata } from 'next';
import { FullStack, fullStackContent, fullStackTitle } from '@/components/portfolios/full-stack';
import { PageLink } from '@/components/portfolios/shared/next-link';

export const metadata: Metadata = {
  title: fullStackTitle('/stack'),
  description: fullStackContent.words.stackAbout,
};

export default function Page() {
  return <FullStack path="/stack" link={PageLink} />;
}
