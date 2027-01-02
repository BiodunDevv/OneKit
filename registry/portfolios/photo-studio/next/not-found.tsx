import { PhotoStudio } from '@/components/portfolios/photo-studio';
import { PageLink } from '@/components/portfolios/shared/next-link';
import { KeepTheme } from '@/components/portfolios/shared/next-theme';

export default function NotFound() {
  return (
    <>
      <KeepTheme />
      <PhotoStudio path="/missing" link={PageLink} />
    </>
  );
}
