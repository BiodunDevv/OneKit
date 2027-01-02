import type { Answer } from './command';
import { at, homeOf, projectOf } from './paths';

export function addressOf(answer: Answer, base: string) {
  switch (answer.kind) {
    case 'run':
      return `${projectOf(base, answer.project.slug)}#demo`;
    case 'open':
      return projectOf(base, answer.project.slug);
    case 'projects':
    case 'manual':
    case 'about':
      return at(base, answer.kind);
    case 'contact':
      return `${homeOf(base)}#contact`;
    default:
      return homeOf(base);
  }
}
