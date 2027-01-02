import type { Metadata } from 'next';
import { PageLink } from '@/components/portfolios/shared/next-link';
import {
  WebBuilder,
  webBuilderContent,
  webBuilderTitle,
} from '@/components/portfolios/web-builder';

export const metadata: Metadata = {
  title: webBuilderTitle('/projects'),
  description: webBuilderContent.words.projectsAbout,
};

export default function Page() {
  return <WebBuilder path="/projects" link={PageLink} />;
}
