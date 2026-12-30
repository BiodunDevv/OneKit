import {
  LegalDocument01Icon,
  Mail01Icon,
  Settings01Icon,
  StarsIcon,
  UserCircleIcon,
  UserGroupIcon,
} from '@hugeicons/core-free-icons';
import { palette } from '../../styles/colors';
import type { ISettingsHeader, ISettingsSection } from './types';
export const DEFAULT_HEADER: ISettingsHeader = {
  name: 'Sylvan',
  avatar: {
    uri: '/native/art/1.jpg',
  },
};
export const DEFAULT_SECTIONS: ISettingsSection[] = [
  {
    id: 'personalize',
    label: 'Personalize',
    rows: [
      {
        id: 'personal-details',
        title: 'Personal & Fitness Details',
        icon: { kind: 'hugeicon', icon: UserCircleIcon },
      },
      {
        id: 'settings',
        title: 'Settings',
        icon: { kind: 'hugeicon', icon: Settings01Icon },
      },
    ],
  },
  {
    id: 'help',
    label: 'Need Help?',
    rows: [
      {
        id: 'contact-us',
        title: 'Contact Us',
        icon: { kind: 'hugeicon', icon: Mail01Icon },
      },
    ],
  },
  {
    id: 'social',
    label: 'Get Involved',
    rows: [
      {
        id: 'instagram',
        title: 'Instagram',
        icon: { kind: 'instagram' },
        accessory: 'external',
      },
      {
        id: 'reddit',
        title: 'Reddit',
        icon: { kind: 'reddit' },
        accessory: 'external',
      },
    ],
  },
  {
    id: 'advocacy',
    rows: [
      {
        id: 'write-a-review',
        title: 'Write a Review',
        icon: { kind: 'hugeicon', icon: StarsIcon },
        accessory: 'external',
      },
      {
        id: 'recommend',
        title: 'Recommend The Outsiders',
        icon: { kind: 'hugeicon', icon: UserGroupIcon },
      },
    ],
  },
  {
    id: 'legal',
    label: 'Legal',
    rows: [
      {
        id: 'terms-of-use',
        title: 'Terms of Use',
        icon: { kind: 'hugeicon', icon: LegalDocument01Icon },
      },
    ],
  },
];
export const CONTENT_HORIZONTAL_PADDING = 20;
export const CONTENT_TOP_PADDING = 14;
export const CONTENT_BOTTOM_PADDING = 48;
export const SHEET_RADIUS = 22;
export const CLOSE_SIZE = 38;
export const AVATAR_SIZE = 118;
export const GROUP_RADIUS = 20;
export const GROUP_CORNER_SMOOTHING = 1;
export const GROUP_BORDER_WIDTH = 0.5;
export const ROW_HEIGHT = 54;
export const ROW_HORIZONTAL_PADDING = 16;
export const ROW_ICON_SIZE = 22;
export const ROW_ICON_GAP = 14;
export const SEPARATOR_INSET = ROW_HORIZONTAL_PADDING + ROW_ICON_SIZE + ROW_ICON_GAP;
export const SECTION_GAP = 26;
export const GROUP_GAP = 12;
export const COLORS = {
  screen: palette.hex1c1c1c,
  close: palette.hex3a3a3a,
  closeIcon: palette.hexf2f2f2,
  avatar: palette.hex3a3a3a,
  name: palette.hexffffff,
  label: palette.hex8e8e8e,
  group: palette.hex2c2c2c,
  groupBorder: palette.rgba_255_255_255_0d04,
  separator: palette.rgba_255_255_255_0d09,
  rowPressed: palette.rgba_255_255_255_0d07,
  title: palette.hexf5f5f5,
  icon: palette.hexffffff,
  accessory: palette.hex8a8a8a,
} as const;
