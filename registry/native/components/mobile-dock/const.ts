import { StyleSheet } from 'react-native';
import type { WithSpringConfig } from 'react-native-reanimated';
import { palette } from '../../styles/colors';

const DOCK_DEFAULTS = {
  height: 64,
  size: 50,
  peakSize: 70,
  spread: 1,
  damping: 18,
  stiffness: 220,
  mass: 0.5,
  dockColor: palette.rgba_255_255_255_0d9,
  iconColor: palette.hexfff,
  tipColor: palette.rgba_255_255_255_0d95,
  tipFontColor: palette.hex333,
  iconRadius: 12,
  dockRadius: 16,
  showTip: true,
  gap: 3,
  paddingTop: 0,
  paddingBottom: 6,
  marginBottom: 0,
} as const;
const ACTIVATE_SPRING: WithSpringConfig = {
  damping: 22,
  stiffness: 400,
  mass: 0.35,
} as const;
const TOOLTIP_SPRING: WithSpringConfig = {
  damping: 20,
  stiffness: 300,
} as const;
const ISACTIVE_INPUT = [0, 1] as const;
const TOOLTIP_OPACITY_INPUT = [0, 0.5] as const;
const TOOLTIP_OPACITY_OUTPUT = [1, 0] as const;
const TOOLTIP_TRANSLATE_OUTPUT = [6, 0] as const;
const styles = StyleSheet.create({
  dockContainer: {
    alignSelf: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: palette.rgba_0_0_0_0d08,
    paddingHorizontal: 6,
    shadowColor: palette.hex000,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 8,
  },
  dockInner: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingBottom: 6,
  },
  iconWrapper: {
    justifyContent: 'flex-end',
    alignItems: 'center',
    overflow: 'visible',
  },
  tooltip: {
    position: 'absolute',
    top: -30,
    alignSelf: 'center',
    borderRadius: 6,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: palette.rgba_0_0_0_0d08,
    paddingHorizontal: 8,
    paddingVertical: 3,
    shadowColor: palette.hex000,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 4,
  },
  tooltipText: {
    fontSize: 11,
    fontWeight: '500',
  },
  iconInner: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: palette.rgba_0_0_0_0d06,
    padding: 6,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: palette.hex000,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
    elevation: 1,
  },
});

export {
  ACTIVATE_SPRING,
  DOCK_DEFAULTS,
  ISACTIVE_INPUT,
  styles,
  TOOLTIP_OPACITY_INPUT,
  TOOLTIP_OPACITY_OUTPUT,
  TOOLTIP_SPRING,
  TOOLTIP_TRANSLATE_OUTPUT,
};
