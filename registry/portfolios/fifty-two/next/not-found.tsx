import { FiftyTwo } from '@/components/portfolios/fifty-two';
import { PageLink } from '@/components/portfolios/shared/next-link';
import { KeepTheme } from '@/components/portfolios/shared/next-theme';

export default function NotFound() {
  return (
    <>
      <KeepTheme />
      <FiftyTwo path="/missing" link={PageLink} />
    </>
  );
}
