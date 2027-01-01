import type { Metadata } from 'next';
import {
  NightShift,
  nightShiftContent,
  nightShiftTitle,
} from '@/components/portfolios/night-shift';
import { PageLink } from '@/components/portfolios/shared/next-link';

export const metadata: Metadata = {
  title: nightShiftTitle('/about'),
  description: nightShiftContent.about.headline,
};

export default function Page() {
  return <NightShift path="/about" link={PageLink} />;
}
