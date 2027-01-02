import { DualSkill } from '@/components/portfolios/dual-skill';
import { PageLink } from '@/components/portfolios/shared/next-link';
import { KeepTheme } from '@/components/portfolios/shared/next-theme';

export default function NotFound() {
  return (
    <>
      <KeepTheme />
      <DualSkill path="/missing" link={PageLink} />
    </>
  );
}
