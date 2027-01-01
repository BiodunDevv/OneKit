import { Casebook } from '@/components/portfolios/casebook';
import { CasebookLink } from '@/components/portfolios/casebook/next-link';
import { KeepTheme } from '@/components/portfolios/casebook/next-theme';

export default function NotFound() {
  return (
    <>
      <KeepTheme />
      <Casebook path="/missing" link={CasebookLink} />
    </>
  );
}
