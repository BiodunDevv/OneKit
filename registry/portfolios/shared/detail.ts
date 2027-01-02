import type { ReactNode } from 'react';

export interface Detail {
  opening: string;
  facts: [name: string, value: string][];
  desk: {
    title: string;
    text: string;
    view: ReactNode;
    notes: { title: string; text: string; at: [x: number, y: number] }[];
  };
  phones: { title: string; text: string; views: ReactNode[]; names?: string[] };
}
