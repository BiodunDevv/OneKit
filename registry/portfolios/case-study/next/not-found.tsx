import { CaseStudy } from '@/components/portfolios/case-study';
import { PageLink } from '@/components/portfolios/shared/next-link';
import { KeepTheme } from '@/components/portfolios/shared/next-theme';

export default function NotFound() {
  return (
    <>
      <KeepTheme />
      <CaseStudy path="/missing" link={PageLink} />
    </>
  );
}
