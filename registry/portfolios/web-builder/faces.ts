import { paint } from './paint';

export interface Face {
  skin: string;
  hair: string;
  shirt: string;
  cut: 'short' | 'long' | 'round' | 'bun';
  glasses?: boolean;
  beard?: boolean;
}

export function face({ skin, hair, shirt, cut, glasses, beard }: Face, back: string) {
  const board = paint(18, 18, back);
  if (cut === 'round') board.box(3, 1, 12, 9, hair).box(4, 0, 10, 1, hair).box(2, 3, 14, 5, hair);
  if (cut === 'long') board.box(3, 2, 12, 13, hair).box(4, 1, 10, 1, hair);
  if (cut === 'bun') board.box(7, 0, 4, 2, hair).box(4, 2, 10, 7, hair);
  if (cut === 'short') board.box(4, 2, 10, 6, hair);
  board.box(3, 15, 12, 3, shirt).box(5, 14, 8, 1, shirt).box(7, 12, 4, 3, skin);
  board.box(5, 4, 8, 9, skin).box(4, 7, 1, 3, skin).box(13, 7, 1, 3, skin);
  board.box(5, 3, 8, 2, hair).box(5, 5, cut === 'short' ? 2 : 1, 1, hair);
  if (beard) board.box(5, 10, 8, 3, hair).box(7, 10, 4, 1, 'w');
  else board.box(8, 11, 2, 1, 'o');
  board.box(6, 8, 1, 1, 'k').box(11, 8, 1, 1, 'k');
  if (glasses)
    board
      .box(5, 7, 3, 3, 'k')
      .box(10, 7, 3, 3, 'k')
      .box(6, 8, 1, 1, 'w')
      .box(11, 8, 1, 1, 'w')
      .box(8, 8, 2, 1, 'k');
  return board.rows();
}
