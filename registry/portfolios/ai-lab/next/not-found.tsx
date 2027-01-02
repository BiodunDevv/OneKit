import { AiLab } from '@/components/portfolios/ai-lab';
import { PageLink } from '@/components/portfolios/shared/next-link';
import { KeepTheme } from '@/components/portfolios/shared/next-theme';

export default function NotFound() {
  return (
    <>
      <KeepTheme />
      <AiLab path="/missing" link={PageLink} />
    </>
  );
}
