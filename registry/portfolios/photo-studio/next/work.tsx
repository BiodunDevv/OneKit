import type { Metadata } from 'next';
import {
  PhotoStudio,
  photoStudioContent,
  photoStudioTitle,
} from '@/components/portfolios/photo-studio';
import { PageLink } from '@/components/portfolios/shared/next-link';

export const metadata: Metadata = {
  title: photoStudioTitle('/work'),
  description: photoStudioContent.words.workTitle,
};

export default function Page() {
  return <PhotoStudio path="/work" link={PageLink} />;
}
