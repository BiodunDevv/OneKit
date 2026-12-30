import {
  createContext,
  type ReactNode,
  type RefObject,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from 'react';
import { View, type ViewInstance, type ViewProps } from 'react-native';
import { type SharedValue, useSharedValue } from 'react-native-reanimated';
import { useReducedMotionPreference } from '../../hooks/use-reduced-motion';
import { palette } from '../../styles/colors';
import {
  BLACK,
  clamp,
  formatHex,
  type Hsva,
  hsvaToRgba,
  parseHex,
  type Rgba,
  rgbaToHsva,
} from './color';

export type Frame = { x: number; y: number; width: number; height: number };

export type ColorPickerContextValue = {
  hsva: Hsva;
  rgba: Rgba;
  hex: string;
  alpha: boolean;
  disabled: boolean;
  reduce: boolean;
  update: (next: Hsva) => void;
  commit: () => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  progress: SharedValue<number>;
  triggerRef: RefObject<ViewInstance | null>;
  triggerFrame: Frame | null;
};

const ColorPickerContext = createContext<ColorPickerContextValue | null>(null);

export function usePickerContext(component: string) {
  const context = useContext(ColorPickerContext);
  if (!context) {
    throw new Error(`${component} must be used within <ColorPicker>`);
  }
  return context;
}

export function useColorPicker() {
  const { hsva, rgba, hex, update, commit, open, setOpen } = usePickerContext('useColorPicker');
  return { hsva, rgba, hex, update, commit, open, setOpen };
}

export type ColorPickerProps = Omit<ViewProps, 'children'> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onValueCommit?: (value: string) => void;
  alpha?: boolean;
  disabled?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disableAnimation?: boolean;
  className?: string;
  children: ReactNode;
};

export function ColorPicker({
  value,
  defaultValue = palette.hex3478f6,
  onValueChange,
  onValueCommit,
  alpha = true,
  disabled = false,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  disableAnimation = false,
  className = '',
  children,
  ...props
}: ColorPickerProps) {
  const reducedMotion = useReducedMotionPreference();
  const reduce = reducedMotion || disableAnimation;
  const triggerRef = useRef<ViewInstance>(null);
  const [triggerFrame, setTriggerFrame] = useState<Frame | null>(null);
  const progress = useSharedValue(defaultOpen ? 1 : 0);

  const [openInternal, setOpenInternal] = useState(defaultOpen);
  const open = openProp ?? openInternal;
  const setOpen = useCallback(
    (next: boolean) => {
      if (next === open || (next && disabled)) return;
      const apply = () => {
        if (openProp === undefined) setOpenInternal(next);
        onOpenChange?.(next);
      };
      if (!next) {
        apply();
        return;
      }
      if (!triggerRef.current) {
        apply();
        return;
      }
      triggerRef.current.measureInWindow((x, y, width, height) => {
        setTriggerFrame({ x, y, width, height });
        apply();
      });
    },
    [disabled, onOpenChange, open, openProp],
  );

  const controlled = value !== undefined;
  const incoming = controlled ? value : defaultValue;
  const [state, setState] = useState(() => ({
    source: incoming,
    hsva: rgbaToHsva(parseHex(incoming) ?? BLACK),
  }));

  let hsva = state.hsva;
  if (controlled && value !== state.source) {
    const parsed = parseHex(value);
    hsva = parsed ? rgbaToHsva(parsed, state.hsva) : state.hsva;
    setState({ source: value, hsva });
  }
  if (!alpha && hsva.a !== 1) hsva = { ...hsva, a: 1 };

  const rgba = hsvaToRgba(hsva);
  const hex = formatHex(rgba);
  const hexRef = useRef(hex);
  hexRef.current = hex;

  const update = useCallback(
    (next: Hsva) => {
      const clean: Hsva = {
        h: clamp(next.h, 0, 360),
        s: clamp(next.s, 0, 100),
        v: clamp(next.v, 0, 100),
        a: alpha ? clamp(next.a, 0, 1) : 1,
      };
      const nextHex = formatHex(hsvaToRgba(clean));
      const changed = nextHex !== hexRef.current;
      hexRef.current = nextHex;
      setState({ source: nextHex, hsva: clean });
      if (changed) onValueChange?.(nextHex);
    },
    [alpha, onValueChange],
  );
  const commit = useCallback(() => onValueCommit?.(hexRef.current), [onValueCommit]);

  const context = useMemo<ColorPickerContextValue>(
    () => ({
      hsva,
      rgba,
      hex,
      alpha,
      disabled,
      reduce,
      update,
      commit,
      open,
      setOpen,
      progress,
      triggerRef,
      triggerFrame,
    }),
    [
      alpha,
      commit,
      disabled,
      hex,
      hsva,
      open,
      progress,
      reduce,
      rgba,
      setOpen,
      triggerFrame,
      update,
    ],
  );

  return (
    <ColorPickerContext.Provider value={context}>
      <View {...props} className={`${disabled ? 'opacity-50' : ''} ${className}`}>
        {children}
      </View>
    </ColorPickerContext.Provider>
  );
}
