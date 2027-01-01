import { PixelYard } from '@/components/portfolios/pixel-yard';
import { PageLink } from '@/components/portfolios/shared/next-link';
import { KeepTheme } from '@/components/portfolios/shared/next-theme';

export default function NotFound() {
  return (
    <>
      <KeepTheme />
      <PixelYard path="/missing" link={PageLink} />
    </>
  );
}
