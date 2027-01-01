import { RoundTrip } from '@/components/portfolios/round-trip';
import { PageLink } from '@/components/portfolios/shared/next-link';
import { KeepTheme } from '@/components/portfolios/shared/next-theme';

export default function NotFound() {
  return (
    <>
      <KeepTheme />
      <RoundTrip path="/missing" link={PageLink} />
    </>
  );
}
