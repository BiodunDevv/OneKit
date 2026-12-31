export interface ParcelMark {
  eyes: readonly [string, string];

  mouth: string;

  silhouette: string;
}

export type ParcelSticker = 'foil' | 'none' | { text: string };

export interface ParcelBox {
  code?: string;

  front?: 'mascot' | 'label' | 'plain';

  label?: string;

  sticker?: ParcelSticker;
}

export type ParcelRows = readonly (readonly ParcelBox[])[];

export const DEFAULT_CODES = ['LOS', 'ACC', 'NBO', 'CPT'];

const shade = (carton: string, toward: number, amount: number) =>
  `#${[1, 3, 5]
    .map((at) => {
      const part = Number.parseInt(carton.slice(at, at + 2), 16) || 0;
      return Math.round(part + (toward - part) * amount)
        .toString(16)
        .padStart(2, '0');
    })
    .join('')}`;

export const inkOn = (carton: string) => shade(carton, 0, 0.8);
export const paperOn = (carton: string) => shade(carton, 255, 0.85);

export const DEFAULT_ROWS: ParcelRows = [4, 3, 2, 1].map((count, row) =>
  Array.from({ length: count }, (_, column) => {
    const front = (column + row * 2) % 3 === 1 ? 'label' : 'mascot';
    return {
      code: DEFAULT_CODES[(column + row) % DEFAULT_CODES.length],
      front,
      sticker: 'foil',
    };
  }),
);

export function normalizeRows(rows: ParcelRows) {
  let columns = 6;
  return rows
    .filter((row) => row.length)
    .slice(0, 6)
    .map((row) => {
      columns = Math.min(row.length, columns);
      return row.slice(0, columns);
    });
}

export function stickerOnFront(box: ParcelBox, row: number, rows: number) {
  return typeof box.sticker === 'object' || box.front === 'label' || row === rows - 1;
}
export const PARCEL_FACE: ParcelMark = {
  eyes: [
    'M178 196c-12 0-22 10-22 22v72c0 12 10 22 22 22s22-10 22-22v-72c0-12-10-22-22-22Z',
    'M334 196c-12 0-22 10-22 22v72c0 12 10 22 22 22s22-10 22-22v-72c0-12-10-22-22-22Z',
  ],
  mouth: 'M198 350q58 56 116 0c10-10 24 4 14 16q-72 74-144 0c-10-12 4-26 14-16Z',
  silhouette: 'M256 48C390 48 464 122 464 256S390 464 256 464S48 390 48 256S122 48 256 48Z',
};
