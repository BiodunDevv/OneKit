import type { Metadata } from 'next';
import { FullStack, fullStackContent, fullStackTitle } from '@/components/portfolios/full-stack';
import { PageLink } from '@/components/portfolios/shared/next-link';

export const metadata: Metadata = {
  title: fullStackTitle('/about'),
  description: fullStackContent.about.headline,
};

export default function Page() {
  return <FullStack path="/about" link={PageLink} />;
}
