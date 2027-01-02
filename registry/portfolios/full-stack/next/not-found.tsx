import { FullStack } from '@/components/portfolios/full-stack';
import { PageLink } from '@/components/portfolios/shared/next-link';
import { KeepTheme } from '@/components/portfolios/shared/next-theme';

export default function NotFound() {
  return (
    <>
      <KeepTheme />
      <FullStack path="/missing" link={PageLink} />
    </>
  );
}
