import type { Metadata } from 'next';
import { AppMaker, appMakerContent, appMakerTitle } from '@/components/portfolios/app-maker';
import { PageLink } from '@/components/portfolios/shared/next-link';

export const metadata: Metadata = {
  title: appMakerTitle('/releases'),
  description: appMakerContent.words.releasesAbout,
};

export default function Page() {
  return <AppMaker path="/releases" link={PageLink} />;
}
