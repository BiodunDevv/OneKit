import { Casebook } from '@/components/portfolios/casebook';
import { PageLink } from '@/components/portfolios/shared/next-link';
import { KeepTheme } from '@/components/portfolios/shared/next-theme';

export default function NotFound() {
  return (
    <>
      <KeepTheme />
      <Casebook path="/missing" link={PageLink} />
    </>
  );
}
