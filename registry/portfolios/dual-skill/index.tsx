import type { ElementType } from 'react';
import { dualSkillContent } from './content';
import { projectOf, sideOf, titleOf } from './find';
import type { DualContent } from './types';
import { View } from './view';

export { dualSkillContent } from './content';
export type * from './types';

export interface DualSkillProps {
  path?: string;
  base?: string;
  link?: ElementType;
  content?: DualContent;
}

export const findProject = (path: string, content: DualContent = dualSkillContent) =>
  projectOf(path, content);

export const findSide = (path: string, content: DualContent = dualSkillContent) =>
  sideOf(path, content);

export const dualSkillTitle = (path: string, content: DualContent = dualSkillContent) =>
  titleOf(path, content);

export function DualSkill({
  path = '/',
  base = '/',
  link = 'a',
  content = dualSkillContent,
}: DualSkillProps) {
  return <View path={path} base={base} link={link} content={content} />;
}
