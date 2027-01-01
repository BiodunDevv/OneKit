import { Console } from '@/components/portfolios/console';
import { PageLink } from '@/components/portfolios/shared/next-link';
import { KeepTheme } from '@/components/portfolios/shared/next-theme';

export default function NotFound() {
  return (
    <>
      <KeepTheme />
      <Console path="/missing" link={PageLink} />
    </>
  );
}
