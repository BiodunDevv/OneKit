import {
  Calendar03Icon,
  CallIcon,
  HelpCircleIcon,
  InformationCircleIcon,
  LanguageCircleIcon,
  LockPasswordIcon,
  Notification03Icon,
  PaintBoardIcon,
  UserCircleIcon,
} from '@hugeicons/core-free-icons';
import { Platform } from 'react-native';
import { palette } from '../../styles/colors';
import type { ISettingsProfile, ISettingsSection } from './types';
export const FONT_FAMILY = Platform.select({
  ios: 'SF Pro Rounded',
  default: undefined,
});
export const DEFAULT_TITLE = 'Profile';
export const DEFAULT_PROFILE: ISettingsProfile = {
  name: 'Alexander the Great',
  email: 'alexander@gmail.com',
  avatar: {
    uri: '/native/art/4.jpg',
  },
};
export const DEFAULT_SECTIONS: ISettingsSection[] = [
  {
    id: 'account',
    rows: [
      {
        id: 'manage-profile',
        title: 'Manage Profile',
        icon: UserCircleIcon,
      },
      {
        id: 'password-security',
        title: 'Password & Security',
        icon: LockPasswordIcon,
      },
      {
        id: 'notifications',
        title: 'Notifications',
        icon: Notification03Icon,
      },
      {
        id: 'language',
        title: 'Language',
        icon: LanguageCircleIcon,
      },
      {
        id: 'about-us',
        title: 'About Us',
        icon: InformationCircleIcon,
      },
      {
        id: 'theme',
        title: 'Theme',
        icon: PaintBoardIcon,
      },
      {
        id: 'appointments',
        title: 'Appointments',
        icon: Calendar03Icon,
      },
      {
        id: 'help-center',
        title: 'Help Center',
        icon: HelpCircleIcon,
      },
      {
        id: 'contact-us',
        title: 'Contact Us',
        icon: CallIcon,
      },
    ],
  },
];
export const CONTENT_HORIZONTAL_PADDING = 18;
export const CONTENT_TOP_PADDING = 10;
export const CONTENT_BOTTOM_PADDING = 48;
export const HEADER_HEIGHT = 52;
export const BACK_SIZE = 36;
export const CARD_RADIUS = 20;
export const CARD_CORNER_SMOOTHING = 2;
export const CARD_BORDER_WIDTH = 0.7;
export const CARD_PADDING = 16;
export const CARD_GAP = 14;
export const AVATAR_SIZE = 56;
export const ROW_HEIGHT = 52;
export const ROW_ICON_SIZE = 20;
export const ROW_ICON_GAP = 14;
export const SECTION_GAP = 0;
export const LABEL_GAP = 10;
export const COLORS = {
  screen: palette.hex0b0b0c,
  title: palette.hexffffff,
  back: palette.hex1c1c1e,
  backIcon: palette.hexffffff,
  card: palette.hex161618,
  cardBorder: palette.rgba_255_255_255_0d08,
  cardPressed: palette.hex1c1c1e,
  avatar: palette.hex1c1c1e,
  name: palette.hexffffff,
  email: palette.hex8e8e93,
  label: palette.hex8e8e93,
  rowPressed: palette.hex1c1c1e,
  rowTitle: palette.hexffffff,
  icon: palette.hexffffff,
  value: palette.hex8e8e93,
  accessory: palette.hex6d6d73,
} as const;
