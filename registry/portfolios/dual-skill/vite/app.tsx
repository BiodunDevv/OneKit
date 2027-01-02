import { DualSkill, dualSkillTitle } from '@/components/portfolios/dual-skill';
import { PageRouter } from '@/components/portfolios/shared/page-router';

export default function App() {
  return <PageRouter title={dualSkillTitle}>{(path) => <DualSkill path={path} />}</PageRouter>;
}
