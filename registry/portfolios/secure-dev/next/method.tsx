import type { Metadata } from 'next';
import { SecureDev, secureDevContent, secureDevTitle } from '@/components/portfolios/secure-dev';
import { PageLink } from '@/components/portfolios/shared/next-link';

export const metadata: Metadata = {
  title: secureDevTitle('/method'),
  description: secureDevContent.words.methodAbout,
};

export default function Page() {
  return <SecureDev path="/method" link={PageLink} />;
}
