import type { Metadata } from 'next';
import { Casebook, casebook, casebookTitle } from '@/components/portfolios/casebook';
import { CasebookLink } from '@/components/portfolios/casebook/next-link';

export const metadata: Metadata = {
  title: casebookTitle('/work'),
  description: casebook.words.casesAbout,
};

export default function Page() {
  return <Casebook path="/work" link={CasebookLink} />;
}
