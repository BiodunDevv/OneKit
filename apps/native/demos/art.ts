/** Sample photos made for OneKit, keyed by the subject each demo asks for. */
const scenes: Record<string, number> = {
  '1470770841072': 1,
  '1500530855697': 2,
  '1511818966892': 3,
  '1486406146926': 3,
  '1497366754035': 4,
  '1441974231531': 5,
  '1507525428034': 6,
};

export function art(id: string, extra = '') {
  const scene = scenes[id.replace('photo-', '').split('-')[0] ?? ''] ?? 3;
  const look = extra.includes('blur') ? '-soft' : extra.includes('sat') ? '-grey' : '';
  return `/native/art/${scene}${look}.jpg`;
}
