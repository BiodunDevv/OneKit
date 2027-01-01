import { ContactSheet, contactSheetTitle } from '@/components/portfolios/contact-sheet';
import { PageRouter } from '@/components/portfolios/shared/page-router';

export default function App() {
  return (
    <PageRouter title={contactSheetTitle}>{(path) => <ContactSheet path={path} />}</PageRouter>
  );
}
