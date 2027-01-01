import { ContactSheet } from '@/components/portfolios/contact-sheet';
import { PageLink } from '@/components/portfolios/shared/next-link';
import { KeepTheme } from '@/components/portfolios/shared/next-theme';

export default function NotFound() {
  return (
    <>
      <KeepTheme />
      <ContactSheet path="/missing" link={PageLink} />
    </>
  );
}
