import { NightShift } from '@/components/portfolios/night-shift';
import { PageLink } from '@/components/portfolios/shared/next-link';
import { KeepTheme } from '@/components/portfolios/shared/next-theme';

export default function NotFound() {
  return (
    <>
      <KeepTheme />
      <NightShift path="/missing" link={PageLink} />
    </>
  );
}
