import type { Metadata } from 'next';
import { DualSkill, dualSkillContent, dualSkillTitle } from '@/components/portfolios/dual-skill';
import { PageLink } from '@/components/portfolios/shared/next-link';

export const metadata: Metadata = {
  title: dualSkillTitle('/about'),
  description: dualSkillContent.about.headline.join(' '),
};

export default function Page() {
  return <DualSkill path="/about" link={PageLink} />;
}
