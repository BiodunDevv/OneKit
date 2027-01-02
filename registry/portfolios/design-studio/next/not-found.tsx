import { DesignStudio } from '@/components/portfolios/design-studio';
import { PageLink } from '@/components/portfolios/shared/next-link';
import { KeepTheme } from '@/components/portfolios/shared/next-theme';

export default function NotFound() {
  return (
    <>
      <KeepTheme />
      <DesignStudio path="/missing" link={PageLink} />
    </>
  );
}
