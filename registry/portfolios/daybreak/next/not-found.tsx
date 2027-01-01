import { Daybreak } from '@/components/portfolios/daybreak';
import { PageLink } from '@/components/portfolios/shared/next-link';
import { KeepTheme } from '@/components/portfolios/shared/next-theme';

export default function NotFound() {
  return (
    <>
      <KeepTheme />
      <Daybreak path="/missing" link={PageLink} />
    </>
  );
}
