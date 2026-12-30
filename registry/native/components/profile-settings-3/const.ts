import {
  Award01Icon,
  BankIcon,
  Comment01Icon,
  CreditCardIcon,
  FingerAccessIcon,
  HelpCircleIcon,
  PreferenceHorizontalIcon,
  Settings01Icon,
  Shield01Icon,
  TranslateIcon,
} from '@hugeicons/core-free-icons';
import { Platform } from 'react-native';
import { palette } from '../../styles/colors';
import type { ISettingsProfile, ISettingsPromo, ISettingsSection } from './types';
export const DEFAULT_TITLE = 'Profile';
export const DEFAULT_PROFILE: ISettingsProfile = {
  name: 'Ava Bennett',
  email: 'avabennett@gmail.com',
  avatar: {
    uri: '/native/art/6.jpg',
  },
};
export const DEFAULT_PROMO: ISettingsPromo = {
  title: 'Upgrade to Pro',
  subtitle: 'Shared budgets, receipt scanning and more.',
  actionLabel: 'Upgrade',
};
export const DEFAULT_SECTIONS: ISettingsSection[] = [
  {
    id: 'account',
    rows: [
      {
        id: 'settings',
        title: 'Settings',
        icon: Settings01Icon,
      },
      {
        id: 'plan-subscription',
        title: 'Plan & Subscription',
        icon: CreditCardIcon,
      },
      {
        id: 'badges',
        title: 'Badges',
        icon: Award01Icon,
      },
      {
        id: 'linked-banks',
        title: 'My Debit Cards & Linked Banks',
        icon: BankIcon,
      },
      {
        id: 'biometrics',
        title: 'Enable finger Print/Face ID',
        icon: FingerAccessIcon,
        accessory: 'switch',
        defaultChecked: true,
      },
    ],
  },
  {
    id: 'app',
    rows: [
      {
        id: 'preferences',
        title: 'Preferences',
        icon: PreferenceHorizontalIcon,
      },
      {
        id: 'privacy-policy',
        title: 'Privacy Policy',
        icon: Shield01Icon,
      },
      {
        id: 'help-support',
        title: 'Help & Support',
        icon: HelpCircleIcon,
      },
    ],
  },
  {
    id: 'more',
    rows: [
      {
        id: 'feedback',
        title: 'Feedback',
        icon: Comment01Icon,
      },
      {
        id: 'language',
        title: 'Language',
        icon: TranslateIcon,
        accessory: 'value',
        value: 'English',
      },
    ],
  },
];
export const CONTENT_HORIZONTAL_PADDING = 18;
export const CONTENT_TOP_PADDING = 12;
export const CONTENT_BOTTOM_PADDING = 40;
export const HEADER_HEIGHT = 52;
export const HEADER_BUTTON_SIZE = 36;
export const CARD_RADIUS = 20;
export const CARD_CORNER_SMOOTHING = 2;
export const CARD_BORDER_WIDTH = 0.5;
export const CARD_GAP = 14;
export const PROFILE_PADDING = 16;
export const AVATAR_SIZE = 50;
export const PROMO_RADIUS = 18;
export const PROMO_PADDING = 16;
export const PROMO_ICON_SIZE = 28;
export const PROMO_GAP = 14;
export const ROW_HEIGHT = 52;
export const ROW_HORIZONTAL_PADDING = 14;
export const ROW_ICON_SIZE = 20;
export const ROW_ICON_GAP = 14;
export const SEPARATOR_INSET = ROW_HORIZONTAL_PADDING + ROW_ICON_SIZE + ROW_ICON_GAP;
export const SECTION_GAP = 12;
export const LABEL_GAP = 10;
export const PROMO_COLORS = [palette.hexffffff, palette.hexe9e9e9] as const;
export const SPARKLE_COLORS = [palette.hex5b8cff, palette.hex1f4fe0, palette.hexffff] as const;
export const FONT_FAMILY = Platform.select({
  ios: 'SF Pro Rounded',
  default: undefined,
});
export const COLORS = {
  screen: palette.hex0b0b0c,
  title: palette.hexffffff,
  headerButton: palette.hex1c1c1e,
  headerButtonIcon: palette.hexffffff,
  card: palette.hex161618,
  cardBorder: palette.rgba_255_255_255_0d08,
  cardPressed: palette.hex1c1c1e,
  avatar: palette.hex1c1c1e,
  name: palette.hexffffff,
  email: palette.hex8e8e93,
  label: palette.hex8e8e93,
  promoTitle: palette.hex0b0b0c,
  promoSubtitle: palette.hex6d6d73,
  promoAction: palette.hex0b0b0c,
  promoActionLabel: palette.hexffffff,
  rowTitle: palette.hexffffff,
  icon: palette.hexffffff,
  value: palette.hex8e8e93,
  accessory: palette.hex6d6d73,
  separator: palette.rgba_255_255_255_0d08,
  switchTrack: palette.hex34c759,
} as const;
