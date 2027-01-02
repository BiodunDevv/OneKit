import { SecureDev } from '@/components/portfolios/secure-dev';
import { PageLink } from '@/components/portfolios/shared/next-link';
import { KeepTheme } from '@/components/portfolios/shared/next-theme';

export default function NotFound() {
  return (
    <>
      <KeepTheme />
      <SecureDev path="/missing" link={PageLink} />
    </>
  );
}
