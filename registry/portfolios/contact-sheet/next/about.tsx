import type { Metadata } from 'next';
import {
  ContactSheet,
  contactSheetContent,
  contactSheetTitle,
} from '@/components/portfolios/contact-sheet';
import { PageLink } from '@/components/portfolios/shared/next-link';

export const metadata: Metadata = {
  title: contactSheetTitle('/about'),
  description: contactSheetContent.about.headline,
};

export default function Page() {
  return <ContactSheet path="/about" link={PageLink} />;
}
