import { AppMaker } from '@/components/portfolios/app-maker';
import { PageLink } from '@/components/portfolios/shared/next-link';
import { KeepTheme } from '@/components/portfolios/shared/next-theme';

export default function NotFound() {
  return (
    <>
      <KeepTheme />
      <AppMaker path="/missing" link={PageLink} />
    </>
  );
}
