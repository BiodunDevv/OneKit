import { PageLink } from '@/components/portfolios/shared/next-link';
import { KeepTheme } from '@/components/portfolios/shared/next-theme';
import { WebBuilder } from '@/components/portfolios/web-builder';

export default function NotFound() {
  return (
    <>
      <KeepTheme />
      <WebBuilder path="/missing" link={PageLink} />
    </>
  );
}
