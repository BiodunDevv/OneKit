import type { Metadata } from 'next';
import { PageLink } from '@/components/portfolios/shared/next-link';
import {
  WebBuilder,
  webBuilderContent,
  webBuilderTitle,
} from '@/components/portfolios/web-builder';

export const metadata: Metadata = {
  title: webBuilderTitle('/about'),
  description: webBuilderContent.about.headline,
};

export default function Page() {
  return <WebBuilder path="/about" link={PageLink} />;
}
