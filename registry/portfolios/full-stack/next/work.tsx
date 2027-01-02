import type { Metadata } from 'next';
import { FullStack, fullStackContent, fullStackTitle } from '@/components/portfolios/full-stack';
import { PageLink } from '@/components/portfolios/shared/next-link';

export const metadata: Metadata = {
  title: fullStackTitle('/work'),
  description: fullStackContent.words.workAbout,
};

export default function Page() {
  return <FullStack path="/work" link={PageLink} />;
}
