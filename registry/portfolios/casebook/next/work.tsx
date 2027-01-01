import type { Metadata } from 'next';
import { Casebook, casebook, casebookTitle } from '@/components/portfolios/casebook';
import { PageLink } from '@/components/portfolios/shared/next-link';

export const metadata: Metadata = {
  title: casebookTitle('/work'),
  description: casebook.words.casesAbout,
};

export default function Page() {
  return <Casebook path="/work" link={PageLink} />;
}
