import type { Metadata } from 'next';
import {
  PhotoStudio,
  photoStudioContent,
  photoStudioTitle,
} from '@/components/portfolios/photo-studio';
import { PageLink } from '@/components/portfolios/shared/next-link';

export const metadata: Metadata = {
  title: photoStudioTitle('/prices'),
  description: photoStudioContent.words.pricesAbout,
};

export default function Page() {
  return <PhotoStudio path="/prices" link={PageLink} />;
}
