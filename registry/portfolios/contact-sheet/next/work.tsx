import type { Metadata } from 'next';
import {
  ContactSheet,
  contactSheetContent,
  contactSheetTitle,
} from '@/components/portfolios/contact-sheet';
import { PageLink } from '@/components/portfolios/shared/next-link';

export const metadata: Metadata = {
  title: contactSheetTitle('/work'),
  description: contactSheetContent.words.workTitle,
};

export default function Page() {
  return <ContactSheet path="/work" link={PageLink} />;
}
