import type { Metadata } from 'next';
import { SecureDev, secureDevContent, secureDevTitle } from '@/components/portfolios/secure-dev';
import { PageLink } from '@/components/portfolios/shared/next-link';

export const metadata: Metadata = {
  title: secureDevTitle('/work'),
  description: secureDevContent.words.workAbout,
};

export default function Page() {
  return <SecureDev path="/work" link={PageLink} />;
}
