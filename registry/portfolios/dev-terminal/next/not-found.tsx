import { DevTerminal } from '@/components/portfolios/dev-terminal';
import { PageLink } from '@/components/portfolios/shared/next-link';
import { KeepTheme } from '@/components/portfolios/shared/next-theme';

export default function NotFound() {
  return (
    <>
      <KeepTheme />
      <DevTerminal path="/missing" link={PageLink} />
    </>
  );
}
