import type { Metadata } from 'next';
import {
  NightShift,
  nightShiftContent,
  nightShiftTitle,
} from '@/components/portfolios/night-shift';
import { PageLink } from '@/components/portfolios/shared/next-link';

export const metadata: Metadata = {
  title: nightShiftTitle('/work'),
  description: nightShiftContent.words.workAbout,
};

export default function Page() {
  return <NightShift path="/work" link={PageLink} />;
}
