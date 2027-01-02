import type { Metadata } from 'next';
import {
  DesignStudio,
  designStudioContent,
  designStudioTitle,
} from '@/components/portfolios/design-studio';
import { PageLink } from '@/components/portfolios/shared/next-link';

export const metadata: Metadata = {
  title: designStudioTitle('/week'),
  description: designStudioContent.words.weekAbout,
};

export default function Page() {
  return <DesignStudio path="/week" link={PageLink} />;
}
