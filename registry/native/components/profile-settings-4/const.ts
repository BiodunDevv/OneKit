import {
  CreditCardIcon,
  FingerAccessIcon,
  HelpCircleIcon,
  Mail01Icon,
  Moon02Icon,
  Notification03Icon,
  Shield01Icon,
  SquareLock01Icon,
  TranslateIcon,
  UserCircleIcon,
} from '@hugeicons/core-free-icons';
import { Platform } from 'react-native';
import { palette } from '../../styles/colors';
import type { ISettingsProfile, ISettingsSection } from './types';
export const FONT_FAMILY = Platform.select({
  ios: 'SF Pro Text',
  default: undefined,
});
export const DEFAULT_TITLE = 'Profile';
export const DEFAULT_SUBTITLE = 'Manage your account and preferences';
export const DEFAULT_LOGOUT_LABEL = 'Log Out';
export const DEFAULT_DELETE_LABEL = 'Delete Account';
export const DEFAULT_VERSION_LABEL = 'Version 1.0.0';
export const DEFAULT_PROFILE: ISettingsProfile = {
  name: 'Ava Bennett',
  email: 'avabennett@gmail.com',
  avatar: {
    uri: '/native/art/5.jpg',
  },
};
export const DEFAULT_SECTIONS: ISettingsSection[] = [
  {
    id: 'account',
    label: 'Account',
    rows: [
      {
        id: 'personal-details',
        title: 'Personal Details',
        icon: UserCircleIcon,
      },
      {
        id: 'notifications',
        title: 'Notifications',
        icon: Notification03Icon,
      },
      {
        id: 'password-security',
        title: 'Password & Security',
        icon: SquareLock01Icon,
      },
      {
        id: 'payment-methods',
        title: 'Payment Methods',
        icon: CreditCardIcon,
      },
    ],
  },
  {
    id: 'preferences',
    label: 'Preferences',
    rows: [
      {
        id: 'appearance',
        title: 'Appearance',
        icon: Moon02Icon,
        accessory: 'value',
        value: 'Dark',
      },
      {
        id: 'language',
        title: 'Language',
        icon: TranslateIcon,
        accessory: 'value',
        value: 'English',
      },
      {
        id: 'face-id',
        title: 'Unlock with Face ID',
        icon: FingerAccessIcon,
        accessory: 'switch',
        defaultChecked: true,
      },
    ],
  },
  {
    id: 'support',
    label: 'Support',
    rows: [
      {
        id: 'help-center',
        title: 'Help Center',
        icon: HelpCircleIcon,
      },
      {
        id: 'privacy-policy',
        title: 'Privacy Policy',
        icon: Shield01Icon,
      },
      {
        id: 'contact-us',
        title: 'Contact Us',
        icon: Mail01Icon,
      },
    ],
  },
];
export const CONTENT_HORIZONTAL_PADDING = 18;
export const CONTENT_TOP_PADDING = 10;
export const CONTENT_BOTTOM_PADDING = 32;
export const SUBTITLE_MARGIN_TOP = 4;
export const HEADER_MARGIN_BOTTOM = 20;
export const CARD_RADIUS = 22;
export const CARD_CORNER_SMOOTHING = 2;
export const CARD_BORDER_WIDTH = 0;
export const PROFILE_PADDING = 16;
export const PROFILE_GAP = 14;
export const AVATAR_SIZE = 65;
export const EDIT_SIZE = 34;
export const ROW_HEIGHT = 50;
export const ROW_HORIZONTAL_PADDING = 16;
export const ROW_ICON_SIZE = 19;
export const ROW_ICON_GAP = 13;
export const SEPARATOR_INSET = ROW_HORIZONTAL_PADDING + ROW_ICON_SIZE + ROW_ICON_GAP;
export const SECTION_GAP = 26;
export const LABEL_GAP = 9;
export const LOGOUT_MARGIN_TOP = 26;
export const LOGOUT_HEIGHT = 54;
export const LOGOUT_RADIUS = LOGOUT_HEIGHT / 2;
export const LOGOUT_GAP = 9;
export const DELETE_MARGIN_TOP = 10;
export const DELETE_HEIGHT = LOGOUT_HEIGHT;
export const DELETE_RADIUS = DELETE_HEIGHT / 2;
export const DELETE_GAP = LOGOUT_GAP;
export const COLORS = {
  screen: palette.hex0b0b0c,
  title: palette.hexffffff,
  subtitle: palette.hex8e8e93,
  card: palette.hex161618,
  cardPressed: palette.hex1c1c1e,
  avatar: palette.hex1c1c1e,
  name: palette.hexffffff,
  email: palette.hex8e8e93,
  edit: palette.rgba_255_255_255_0d08,
  editIcon: palette.hexffffff,
  label: palette.hex8e8e93,
  rowTitle: palette.hexffffff,
  icon: palette.hexffffff,
  value: palette.hex8e8e93,
  accessory: palette.hex6d6d73,
  separator: palette.rgba_255_255_255_0d08,
  switchTrack: palette.hex34c759,
  logout: palette.hexffffff,
  logoutPressed: palette.hexa0a0a6,
  logoutLabel: palette.hex0b0b0c,
  deleteButton: palette.hex161618,
  deleteButtonPressed: palette.hex1c1c1e,
  deleteLabel: palette.hexff5555,
  version: palette.hexa0a0a6,
} as const;
