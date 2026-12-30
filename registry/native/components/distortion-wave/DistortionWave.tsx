/* Distortion waves for React Native.

   The views stay the views: a clear Skia canvas lies over them and owns only
   the pixels the wave changes. Where it bends, splits or blurs them it draws
   from a picture of the view, taken as the wave starts; the colour, the rim
   and the dots are laid over whatever is there. Everywhere else what shows is
   the live view, still sharp and still animating. Live layers (<WaveLive>)
   are drawn by the canvas itself, every frame, bent with the rest.

   With two views the first is live until the front leaves the source and the
   second from then on: the canvas carries the first ahead of the front and
   the second in behind it, and hands over to the live view as the wave dies
   down. Without a second view the wave passes over the first and leaves it
   as it was.

   Every frame is worked out on the UI thread from one progress number, in a
   worklet: nothing crosses to JavaScript while the wave plays.

   With `pressure` on, the wave answers how hard it was sent: the touches on
   it are read as they come (see pressure.ts), and a firmer press gathers
   longer and deeper and sends a stronger wave, a lighter one is quick and
   subtle. */

import {
  Canvas,
  ClipOp,
  makeImageFromView,
  Picture,
  type SkImage,
  Skia,
  type SkPicture,
} from '@shopify/react-native-skia';
import type React from 'react';
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  type LayoutChangeEvent,
  PixelRatio,
  Platform,
  type StyleProp,
  StyleSheet,
  useColorScheme,
  View,
  type ViewProps,
  type ViewStyle,
} from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  runOnJS,
  runOnUI,
  useAnimatedReaction,
  useAnimatedStyle,
  useDerivedValue,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {
  type LiveRect,
  type LiveRegistry,
  type LiveSide,
  liveSet,
  SideContext,
  type ViewInstance,
  WaveContext,
} from './live';
import {
  defaultStyle,
  duration,
  hexToRgb,
  lightSinglePalette,
  lightStyle,
  makeParticles,
  PALETTES,
  PARTICLE_STRIDE,
  type Palette,
  type PaletteName,
  type Point,
  particleSpots,
  type Rect,
  rimLumps,
  singlePalette,
  smooth,
  toOklab,
  type WaveStyle,
  type WaveType,
  waveFront,
} from './model';
import {
  learnUsualPress,
  type PressRun,
  type PressTrack,
  pressAt,
  pressedStyle,
  usualPress,
  withPress,
} from './pressure';
import { buildScreen, NEAR, reblurScreen, type Screen } from './screens';
import { UNIFORM_FLOATS, WAVE_EFFECT } from './shader';

export type { ViewInstance } from './live';

export type SourceLike = React.RefObject<ViewInstance | null> | Rect | null | undefined;

export type PaletteLike = PaletteName | Palette | (string & {});

export type WaveStyleInput = Partial<Omit<WaveStyle, 'type' | 'palette'>>;

export interface PlayOptions {
  source?: SourceLike;
  focus?: Point | null;
  pressure?: number;
}

export interface DistortionWaveHandle {
  play(options?: PlayOptions): void;
  reverse(options?: PlayOptions): void;
  reset(): void;
  prepare(): Promise<void>;
}

export interface DistortionWaveProps extends Omit<ViewProps, 'children'> {
  children?: React.ReactNode;
  revealedContent?: React.ReactNode;
  overlay?: React.ReactNode;
  revealed?: boolean;
  type?: WaveType;
  source?: SourceLike;
  focus?: Point | null;
  palette?: PaletteLike;
  appearance?: 'auto' | 'light' | 'dark';
  look?: 'glow' | 'dither';
  pixelSize?: number;
  pixelGlow?: number;
  pixelDust?: number;
  waveStyle?: WaveStyleInput;
  scale?: number;
  cornerRadius?: number;
  scrub?: number | null;
  live?: boolean;
  recapture?: boolean;
  prewarm?: boolean;
  reducedMotion?: 'system' | 'always' | 'never';
  pressure?: boolean | number;
  onLaunch?: (pressure: number) => void;
  onFinish?: (revealed: boolean) => void;
  style?: StyleProp<ViewStyle>;
}

const GAIN_IN = 0.1;
const HANDOVER = 0.06;
const PRESS_WINDOW = 2000;
const PRESSURE_WINDOW = 5;

interface PressRecord {
  down: number;
  end: number;
  t: number[];
  r: number[];
  f: number[];
  used: boolean;
  native0: number;
}

const clock = () => performance.now() / 1000;
const clamp01 = (x: number) => Math.min(Math.max(x, 0), 1);

function trackOf(rec: PressRecord, start: number): PressTrack {
  return {
    down: rec.down - start,
    end: rec.end < 0 ? -1 : rec.end - start,
    t: rec.t.map((x) => x - start),
    r: rec.r.slice(),
    f: rec.f.slice(),
  };
}

function pixelGrid(pd: number, size: number) {
  const cell = Math.max(2, Math.round(3.2 * Math.max(size, 0.3) * pd));
  const parity = cell % 2;
  const matching = (x: number) => {
    let n = Math.round(x);
    if (n % 2 !== parity) n += x > n ? 1 : -1;
    return Math.max(parity === 1 ? 1 : 2, n);
  };
  const lit = Math.min(cell, matching(cell - Math.max(0.6 * pd, cell * 0.22)));
  const ghost = Math.min(lit, matching(lit * 0.42));
  const dust = Math.min(lit, matching(lit * 0.8));
  return { cell, lit, ghost, dust };
}

const HEX_PALETTES = new Map<string, Palette>();

function paletteOf(given: PaletteLike | undefined, fallback: Palette, light = false): Palette {
  if (!given) return fallback;
  if (typeof given !== 'string') return given;
  if (given in PALETTES) return PALETTES[given as PaletteName];
  if (!/^#?[0-9a-f]{6}$/i.test(given)) return fallback;
  const key = given.replace('#', '').toLowerCase() + (light ? '|light' : '');
  let p = HEX_PALETTES.get(key);
  if (!p) {
    const c = hexToRgb(key.slice(0, 6));
    p = light ? lightSinglePalette(c) : singlePalette(c);
    HEX_PALETTES.set(key, p);
  }
  return p;
}

function paletteUniforms(s: WaveStyle) {
  const colors = Math.min(s.palette.colors.length, 9);
  const pal: number[] = [];
  for (let i = 0; i < 9; i++) pal.push(...toOklab(s.palette.colors[Math.min(i, colors - 1)]));
  return {
    pal,
    palCount: Math.max(colors, 1),
    ahead: toOklab(s.palette.ahead),
    behind: toOklab(s.palette.behind),
  };
}

type ElementLike = {
  getBoundingClientRect?: () => { x: number; y: number; width: number; height: number };
};

function frameOf(view: unknown): { x: number; y: number; w: number; h: number } | null {
  const el = view as ElementLike | null;
  if (el && typeof el.getBoundingClientRect === 'function') {
    const r = el.getBoundingClientRect();
    if (r && r.width > 0 && r.height > 0) return { x: r.x, y: r.y, w: r.width, h: r.height };
  }
  return null;
}

const isRef = (s: SourceLike): s is React.RefObject<ViewInstance | null> =>
  !!s && typeof s === 'object' && 'current' in s;

export const DistortionWave = forwardRef<DistortionWaveHandle, DistortionWaveProps>(
  function DistortionWave(props, ref) {
    const {
      children,
      revealedContent,
      overlay,
      revealed,
      type = 'vertical',
      source,
      focus,
      palette,
      appearance = 'auto',
      look = 'glow',
      pixelSize = 1,
      pixelGlow = 0.6,
      pixelDust = 1.5,
      waveStyle,
      scale = 1,
      cornerRadius,
      scrub = null,
      live = true,
      recapture = true,
      prewarm = true,
      reducedMotion = 'system',
      pressure = false,
      onLaunch,
      onFinish,
      style,
      onLayout,
      onTouchStart,
      onTouchMove,
      onTouchEnd,
      onTouchCancel,
      onPointerDown,
      onPointerMove,
      ...rest
    } = props;

    const two = revealedContent != null;
    const progress = useSharedValue(revealed ? 1 : 0);
    const systemReduced = useReducedMotion();
    const plain = reducedMotion === 'always' || (reducedMotion === 'system' && systemReduced);
    const k = scale > 0 ? scale : 1;
    const pd = PixelRatio.get();

    const flat = StyleSheet.flatten(style) ?? {};
    const radiusFromStyle = typeof flat.borderRadius === 'number' ? flat.borderRadius : undefined;
    const round = radiusFromStyle != null && flat.borderCurve !== 'continuous';
    const scheme = useColorScheme();
    const schemeRef = useRef(scheme);
    schemeRef.current = scheme;
    const [heldScheme, setHeldScheme] = useState(scheme);
    const light = appearance === 'auto' ? heldScheme === 'light' : appearance === 'light';

    const waveKey = JSON.stringify(waveStyle ?? null);
    const paletteKey = typeof palette === 'string' ? palette : JSON.stringify(palette ?? null);
    const resolved = useMemo(() => {
      const s = defaultStyle(type);
      if (waveStyle) {
        const into = s as unknown as Record<string, number>;
        for (const key in waveStyle) {
          const v = (waveStyle as Record<string, unknown>)[key];
          if (typeof v === 'number' && isFinite(v)) into[key] = v;
        }
      }
      s.palette = paletteOf(palette, s.palette, light);
      const corner = cornerRadius ?? radiusFromStyle;
      if (corner != null) s.cornerRadius = corner / k;
      const thin = Math.sqrt(k);
      s.hairlineWidth /= thin;
      s.particleSize /= thin;
      return light ? lightStyle(s) : s;
    }, [type, waveKey, paletteKey, cornerRadius, radiusFromStyle, k, light]);

    const styleSV = useSharedValue(resolved);
    const paletteSV = useSharedValue(paletteUniforms(resolved));
    const dotsSV = useSharedValue(makeParticles(resolved));
    useEffect(() => {
      styleSV.value = resolved;
      paletteSV.value = paletteUniforms(resolved);
      dotsSV.value = makeParticles(resolved);
    }, [resolved, styleSV, paletteSV, dotsSV]);

    const rootRef = useRef<ViewInstance>(null);
    const contentRef = useRef<ViewInstance>(null);
    const revealedRef = useRef<ViewInstance>(null);
    const [size, setSize] = useState<{ w: number; h: number } | null>(null);
    const sizeSV = useSharedValue({ w: 1, h: 1 });
    const srcSV = useSharedValue<Rect>({ x: 0, y: 0, w: 1, h: 1 });
    const focusSV = useSharedValue<Point | null>(null);
    const flagsSV = useSharedValue({ same: !two, round, live, plain, light });
    useEffect(() => {
      flagsSV.value = { same: !two, round, live, plain, light };
    }, [two, round, live, plain, light, flagsSV]);
    const pixelSV = useSharedValue({
      on: look === 'dither',
      halo: pixelGlow,
      trail: pixelDust,
      ...pixelGrid(pd, pixelSize),
    });
    useEffect(() => {
      pixelSV.value = {
        on: look === 'dither',
        halo: pixelGlow,
        trail: pixelDust,
        ...pixelGrid(pd, pixelSize),
      };
    }, [look, pixelGlow, pixelDust, pixelSize, pd, pixelSV]);

    const liveRefs = useRef(
      new Map<string, { side: LiveSide; ref: React.RefObject<ViewInstance | null> }>(),
    );
    const liveRects = useSharedValue<LiveRect[]>([]);
    const livePictures = useSharedValue<Record<string, SkPicture>>({});
    const measureLive = useCallback(() => {
      const root = frameOf(rootRef.current);
      if (!root) return;
      const rects: LiveRect[] = [];
      liveRefs.current.forEach((entry, id) => {
        const f = frameOf(entry.ref.current);
        if (f)
          rects.push({ id, side: entry.side, x: f.x - root.x, y: f.y - root.y, w: f.w, h: f.h });
      });
      liveRects.value = rects;
    }, [liveRects]);
    const pendingMeasure = useRef(0);
    const relayout = useCallback(() => {
      cancelAnimationFrame(pendingMeasure.current);
      pendingMeasure.current = requestAnimationFrame(measureLive);
    }, [measureLive]);
    const registry = useMemo<LiveRegistry>(
      () => ({
        register: (id, side, r) => {
          liveRefs.current.set(id, { side, ref: r });
          relayout();
        },
        unregister: (id) => {
          liveRefs.current.delete(id);
          relayout();
          runOnUI(() => {
            'worklet';
            const next: Record<string, SkPicture> = {};
            const was = livePictures.value;
            for (const key in was) if (key !== id) next[key] = was[key];
            livePictures.value = next;
          })();
        },
        relayout,
        pictures: livePictures,
      }),
      [relayout, livePictures],
    );

    const handleLayout = useCallback(
      (e: LayoutChangeEvent) => {
        const { width, height } = e.nativeEvent.layout;
        setSize((was) =>
          was && was.w === width && was.h === height ? was : { w: width, h: height },
        );
        sizeSV.value = { w: width, h: height };
        relayout();
        onLayout?.(e);
      },
      [onLayout, sizeSV, relayout],
    );

    const contentScreen = useSharedValue<Screen | null>(null);
    const revealedScreen = useSharedValue<Screen | null>(null);
    const fresh = useSharedValue(0);
    const readyAt = useSharedValue(-1);
    const warming = useSharedValue(0);
    const captureRun = useRef(0);
    const scrubbing = useRef(scrub != null);
    scrubbing.current = scrub != null;
    const endWarm = useCallback(() => {
      setTimeout(() => {
        warming.value = 0;
      }, 150);
    }, [warming]);

    const capture = useCallback(
      async (forRun: boolean, warm = false) => {
        const which = ++captureRun.current;
        // A browser cannot picture a view, so there the wave runs as colour alone.
        const takeContent = Platform.OS !== 'web';
        const takeRevealed = two && takeContent;
        const [content, shown] = await Promise.all([
          takeContent
            ? makeImageFromView(contentRef as never).catch(() => null)
            : Promise.resolve(null),
          takeRevealed
            ? makeImageFromView(revealedRef as never).catch(() => null)
            : Promise.resolve(null),
        ]);
        if (which !== captureRun.current) return;
        const box = sizeSV.value;
        const blur = styleSV.value.blur;
        const vw = box.w / k;
        const vh = box.h / k;
        const held = scrubbing.current;
        runOnUI((c: SkImage | null, r: SkImage | null) => {
          'worklet';
          if (c) contentScreen.value = buildScreen(c, vw, vh, blur);
          if (r) revealedScreen.value = buildScreen(r, vw, vh, blur);
          if (warm) {
            warming.value = 1;
            runOnJS(endWarm)();
          } else if (forRun && contentScreen.value) {
            readyAt.value =
              !held && progress.value > 0 && progress.value < 1
                ? progress.value * duration(styleSV.value)
                : -1;
            fresh.value = 1;
          }
        })(content, shown);
      },
      [two, k, endWarm],
    );

    useEffect(() => {
      const box = sizeSV.value;
      const vw = box.w / k;
      const vh = box.h / k;
      const blur = resolved.blur;
      runOnUI(() => {
        'worklet';
        if (contentScreen.value)
          contentScreen.value = reblurScreen(contentScreen.value, vw, vh, blur);
        if (revealedScreen.value)
          revealedScreen.value = reblurScreen(revealedScreen.value, vw, vh, blur);
      })();
    }, [resolved.blur, k, sizeSV, contentScreen, revealedScreen]);

    const run = useRef(0);
    const atRest = useRef(true);
    const [restSide, setRestSide] = useState<'content' | 'revealed' | null>(
      revealed ? 'revealed' : 'content',
    );
    const touch = useRef<{ x: number; y: number; t: number } | null>(null);
    const onFinishRef = useRef(onFinish);
    onFinishRef.current = onFinish;
    useEffect(() => {
      if (atRest.current) setHeldScheme(scheme);
    }, [scheme]);

    const pressRec = useRef<PressRecord | null>(null);
    const pressRun = useRef<{
      rec: PressRecord;
      start: number;
      which: number;
      base: Omit<PressRun, 'track' | 'fixed'>;
    } | null>(null);
    const pressSV = useSharedValue<PressRun | null>(null);
    const launchArmed = useSharedValue(0);
    const onLaunchRef = useRef(onLaunch);
    onLaunchRef.current = onLaunch;

    const pushPress = useCallback(() => {
      const pr = pressRun.current;
      if (!pr || pr.which !== run.current) return;
      pressSV.value = { ...pr.base, fixed: -1, track: trackOf(pr.rec, pr.start) };
    }, [pressSV]);

    const timeOf = (rec: PressRecord, nativeTs: number | undefined) =>
      rec.native0 > 0 && typeof nativeTs === 'number' && nativeTs > 0
        ? rec.down + (nativeTs - rec.native0) / 1000
        : clock();

    const pressSample = useCallback(
      (radius: number, force: number, nativeTs?: number) => {
        const now = clock();
        let rec = pressRec.current;
        if (!rec || rec.end >= 0) {
          rec = { down: now, end: -1, t: [], r: [], f: [], used: false, native0: 0 };
          pressRec.current = rec;
        }
        if (!rec.native0 && typeof nativeTs === 'number' && nativeTs > 0) rec.native0 = nativeTs;
        rec.t.push(Math.max(timeOf(rec, nativeTs), rec.down));
        rec.r.push(radius);
        rec.f.push(force);
        pushPress();
      },
      [pushPress],
    );

    const pressEnd = useCallback(
      (cancelled: boolean, nativeTs?: number) => {
        const rec = pressRec.current;
        if (!rec || rec.end >= 0) return;
        rec.end = Math.max(timeOf(rec, nativeTs), rec.down);
        pushPress();
        if (!cancelled) learnUsualPress(Math.max(0, ...rec.r), rec.end - rec.down);
      },
      [pushPress],
    );

    type TouchEvent = Parameters<NonNullable<ViewProps['onTouchStart']>>[0];
    type PointerEvent = Parameters<NonNullable<ViewProps['onPointerDown']>>[0];
    const forceOf = (e: TouchEvent) => {
      const f = (e.nativeEvent as { force?: number }).force;
      return typeof f === 'number' && f > 0 ? Math.min(f, 1) : -1;
    };

    const handleTouchStart = useCallback(
      (e: TouchEvent) => {
        touch.current = { x: e.nativeEvent.pageX, y: e.nativeEvent.pageY, t: Date.now() };
        if (pressure === true) pressSample(0, forceOf(e), e.nativeEvent.timestamp);
        onTouchStart?.(e);
      },
      [onTouchStart, pressure, pressSample],
    );
    const handleTouchMove = useCallback(
      (e: TouchEvent) => {
        if (pressure === true && pressRec.current && pressRec.current.end < 0)
          pressSample(0, forceOf(e), e.nativeEvent.timestamp);
        onTouchMove?.(e);
      },
      [onTouchMove, pressure, pressSample],
    );
    const handleTouchEnd = useCallback(
      (e: TouchEvent) => {
        if (pressure === true && e.nativeEvent.touches.length === 0)
          pressEnd(false, e.nativeEvent.timestamp);
        onTouchEnd?.(e);
      },
      [onTouchEnd, pressure, pressEnd],
    );
    const handleTouchCancel = useCallback(
      (e: TouchEvent) => {
        if (pressure === true) pressEnd(true, e.nativeEvent.timestamp);
        onTouchCancel?.(e);
      },
      [onTouchCancel, pressure, pressEnd],
    );
    const handlePointer = useCallback(
      (e: PointerEvent) => {
        const ne = e.nativeEvent as { pointerType?: string; width?: number; pressure?: number };
        if (
          pressure === true &&
          ne.pointerType === 'touch' &&
          typeof ne.width === 'number' &&
          ne.width > 2
        ) {
          const force =
            typeof ne.pressure === 'number' && ne.pressure > 0 && ne.pressure !== 0.5
              ? ne.pressure
              : -1;
          if (!pressRec.current || pressRec.current.end < 0 || e.type === 'pointerdown')
            pressSample(ne.width / 2, force);
        }
      },
      [pressure, pressSample],
    );
    const handlePointerDown = useCallback(
      (e: PointerEvent) => {
        handlePointer(e);
        onPointerDown?.(e);
      },
      [handlePointer, onPointerDown],
    );
    const handlePointerMove = useCallback(
      (e: PointerEvent) => {
        if (pressRec.current && pressRec.current.end < 0) handlePointer(e);
        onPointerMove?.(e);
      },
      [handlePointer, onPointerMove],
    );

    const fireLaunch = useCallback((which: number, p: number) => {
      if (which === run.current) onLaunchRef.current?.(p);
    }, []);

    const aim = useCallback(
      (to: 0 | 1, options?: PlayOptions) => {
        const box = sizeSV.value;
        const root = frameOf(rootRef.current);
        const given = options?.source !== undefined ? options.source : source;
        const press =
          touch.current && Date.now() - touch.current.t < PRESS_WINDOW ? touch.current : null;
        const at = press && root ? { x: press.x - root.x, y: press.y - root.y } : null;
        let rect: Rect | null = null;
        if (isRef(given)) {
          const f = frameOf(given.current);
          if (f && root) rect = { x: f.x - root.x, y: f.y - root.y, w: f.w, h: f.h };
        } else if (given) {
          rect = { x: given.x * k, y: given.y * k, w: given.w * k, h: given.h * k };
        }
        if (!rect && to === 0 && !atRest.current) return;
        if (!rect) {
          if (type === 'center') {
            const c = at ?? { x: box.w / 2, y: box.h / 2 };
            rect = { x: c.x - 29 * k, y: c.y - 29 * k, w: 58 * k, h: 58 * k };
          } else if (type === 'horizontal') {
            const len = Math.min(box.h * 0.5, 240 * k);
            rect = { x: -20 * k, y: (box.h - len) / 2, w: 40 * k, h: len };
          } else {
            const len = Math.min(box.w - 48 * k, 345 * k);
            rect = { x: (box.w - len) / 2, y: box.h - 82 * k, w: len, h: 58 * k };
          }
        }
        const asked = options && 'focus' in options ? options.focus : focus;
        let lean: Point | null = null;
        if (asked != null) lean = { x: asked.x * k, y: asked.y * k };
        else if (
          asked === undefined &&
          at &&
          at.x >= rect.x - 8 &&
          at.x <= rect.x + rect.w + 8 &&
          at.y >= rect.y - 8 &&
          at.y <= rect.y + rect.h + 8
        )
          lean = at;
        srcSV.value = { x: rect.x / k, y: rect.y / k, w: rect.w / k, h: rect.h / k };
        focusSV.value = lean ? { x: lean.x / k, y: lean.y / k } : null;
      },
      [source, focus, type, k, sizeSV, srcSV, focusSV],
    );

    const finished = useCallback(
      (which: number, to: 0 | 1) => {
        if (which !== run.current) return;
        atRest.current = true;
        setRestSide(to === 1 ? 'revealed' : 'content');
        setHeldScheme(schemeRef.current);
        onFinishRef.current?.(to === 1);
      },
      [two],
    );

    const start = useCallback(
      (to: 0 | 1, options?: PlayOptions, fromStart = false) => {
        if (!fromStart && atRest.current && progress.value === to) return;
        const which = ++run.current;
        const fromRest = atRest.current;
        aim(to, options);
        measureLive();
        atRest.current = false;
        setRestSide(null);
        const s = styleSV.value;
        const total = duration(s);

        const now = clock();
        const rec = pressRec.current;
        const unanswered =
          rec &&
          !rec.used &&
          rec.down <= now + 0.1 &&
          (rec.end < 0 ? now : rec.end) >= now - PRESSURE_WINDOW
            ? rec
            : null;
        if (unanswered) unanswered.used = true;
        const sending = to === 1 && (fromStart || fromRest);
        let follow: PressRun | null = null;
        if (sending) {
          const asked = options?.pressure ?? (typeof pressure === 'number' ? pressure : undefined);
          const base = {
            cal: usualPress(),
            anticipation: s.anticipation,
            response: clamp01(s.pressureResponse),
            timing: s.pressureTiming,
          };
          pressRun.current = null;
          if (!plain && s.pressureResponse > 0) {
            if (asked != null && isFinite(asked))
              follow = { ...base, track: null, fixed: clamp01(asked) };
            else if (pressure === true && unanswered) {
              pressRun.current = { rec: unanswered, start: now, which, base };
              follow = { ...base, fixed: -1, track: trackOf(unanswered, now) };
            }
          }
          pressSV.value = follow;
        }
        launchArmed.value = sending ? which : 0;
        if (fromStart) progress.value = to === 1 ? 0 : 1;
        if (!plain) {
          const have = contentScreen.value != null && (!two || revealedScreen.value != null);
          if (recapture || !have) {
            fresh.value = 0;
            readyAt.value = -1;
            capture(true);
          } else {
            readyAt.value = -1;
            fresh.value = 1;
          }
        }
        const done = (ok?: boolean) => {
          'worklet';
          if (ok) runOnJS(finished)(which, to);
        };
        if (plain) {
          progress.value = withTiming(to, { duration: 300, easing: Easing.linear }, done);
        } else if (to === 1 && follow) {
          progress.value = withPress(pressSV, total, done);
        } else if (to === 1) {
          progress.value = withTiming(1, { duration: total * 1000, easing: Easing.linear }, done);
        } else {
          const e = Easing.bezier(s.easeX1 ?? 0.22, s.easeY1 ?? 1, s.easeX2 ?? 0.36, s.easeY2 ?? 1);
          progress.value = withTiming(
            0,
            { duration: (total / s.returnSpeed) * 1000, easing: e },
            done,
          );
        }
      },
      [
        aim,
        measureLive,
        capture,
        finished,
        plain,
        recapture,
        two,
        progress,
        styleSV,
        fresh,
        readyAt,
        contentScreen,
        revealedScreen,
        pressure,
        pressSV,
        launchArmed,
      ],
    );

    useAnimatedReaction(
      () => progress.value,
      (p, prev) => {
        const which = launchArmed.value;
        if (which === 0 || prev == null || p <= 0) return;
        const st = styleSV.value;
        const at = st.anticipation / duration(st);
        if (p < at || (prev >= at && at > 0)) return;
        launchArmed.value = 0;
        const r = pressSV.value;
        runOnJS(fireLaunch)(which, r ? pressAt(r, st.anticipation) : 0.5);
      },
    );

    const mounted = useRef(false);
    useEffect(() => {
      if (!mounted.current) {
        mounted.current = true;
        return;
      }
      if (revealed === undefined || scrub != null) return;
      start(revealed ? 1 : 0);
    }, [revealed]);

    useEffect(() => {
      if (scrub == null || !size) return;
      cancelAnimation(progress);
      pressSV.value = null;
      launchArmed.value = 0;
      aim(1);
      measureLive();
      progress.value = Math.min(Math.max(scrub, 0), 1);
      if (fresh.value === 1) return;
      const t = setTimeout(() => capture(true), 250);
      return () => clearTimeout(t);
    }, [scrub, size]);
    useEffect(() => {
      if (scrub != null || !size) return;
      if (atRest.current) progress.value = revealed ? 1 : 0;
    }, [scrub]);

    useEffect(() => {
      if (!prewarm || !size || plain) return;
      const t = setTimeout(() => {
        if (atRest.current && scrub == null) capture(false, true);
      }, 250);
      return () => clearTimeout(t);
    }, [size == null, prewarm, plain]);

    useImperativeHandle(
      ref,
      () => ({
        play: (options) => start(1, options, true),
        reverse: (options) => start(0, options),
        reset: () => {
          run.current++;
          cancelAnimation(progress);
          launchArmed.value = 0;
          pressSV.value = null;
          progress.value = 0;
          atRest.current = true;
          setRestSide('content');
        },
        prepare: () => capture(false),
      }),
      [start, capture, progress, launchArmed, pressSV],
    );

    const empty = useMemo(() => {
      const recorder = Skia.PictureRecorder();
      recorder.beginRecording(Skia.XYWHRect(0, 0, 1, 1));
      return recorder.finishRecordingAsPicture();
    }, []);
    const emptySV = useSharedValue<SkPicture>(empty);
    const clear = useMemo(() => Skia.Shader.MakeColor(Skia.Color('transparent')), []);
    const clearSV = useSharedValue(clear);

    const liveSets = useDerivedValue(() => {
      const blur = contentScreen.value
        ? contentScreen.value.blur
        : Math.max(styleSV.value.blur, NEAR);
      return {
        content: liveSet(liveRects.value, livePictures.value, 0, NEAR * k, blur * k),
        revealed: liveSet(liveRects.value, livePictures.value, 1, NEAR * k, blur * k),
      };
    });

    const picture = useDerivedValue<SkPicture>(() => {
      const p = progress.value;
      const warm = warming.value;
      const flags = flagsSV.value;
      const box = sizeSV.value;
      const cs = contentScreen.value;
      const rs = revealedScreen.value;
      const lives = liveSets.value;
      const active = p > 0 && p < 1 && !flags.plain;

      if (!active && warm === 0) {
        const showC = flags.same || p <= 0 || flags.plain;
        const showR = !flags.same && (p >= 1 || flags.plain);
        if (!(showC && lives.content) && !(showR && lives.revealed)) return emptySV.value;
        const recorder = Skia.PictureRecorder();
        const canvas = recorder.beginRecording(Skia.XYWHRect(0, 0, box.w, box.h));
        const fade = Skia.Paint();
        if (showC && lives.content) {
          if (flags.plain && !flags.same) {
            fade.setAlphaf(1 - p);
            canvas.saveLayer(fade);
          }
          canvas.drawPicture(lives.content.picture);
          if (flags.plain && !flags.same) canvas.restore();
        }
        if (showR && lives.revealed) {
          if (flags.plain) {
            fade.setAlphaf(p);
            canvas.saveLayer(fade);
          }
          canvas.drawPicture(lives.revealed.picture);
          if (flags.plain) canvas.restore();
        }
        return recorder.finishRecordingAsPicture();
      }

      const tuned = styleSV.value;
      const fx = paletteSV.value;
      const vw = box.w / k;
      const vh = box.h / k;
      const total = duration(tuned);
      const warmUp = !active;
      const pr = pressSV.value;
      const st = pr && !warmUp ? pressedStyle(tuned, pressAt(pr, p * total)) : tuned;
      const front = waveFront(
        warmUp ? (st.anticipation + 0.2) / total : p,
        srcSV.value,
        vw,
        vh,
        st,
        focusSV.value,
      );

      const images = (warmUp ? cs != null : fresh.value === 1 && cs != null) ? 1 : 0;
      const t = front.time;
      const since = readyAt.value < 0 ? 1 : Math.abs(t - readyAt.value);
      const gain = images === 1 ? smooth(0, GAIN_IN, since) : 0;
      const energy = warmUp ? 0 : front.energy * gain;
      const gravity = warmUp ? 0 : front.gravity * gain;
      const acting = warmUp || energy > 0;
      const same = flags.same || rs == null;
      const launched = front.launched;
      const liveRevealed = !same && launched && images === 1 ? 1 : 0;
      const handover = !same && Math.abs(t - st.anticipation) < HANDOVER;
      const floor = warmUp ? 0 : !flags.live || handover ? 1 : 0;
      const blurR = cs ? cs.blur : Math.max(st.blur, NEAR);

      const u: number[] = new Array(UNIFORM_FLOATS);
      let i = 0;
      u[i++] = front.ox;
      u[i++] = front.oy;
      u[i++] = front.spine;
      u[i++] = front.radius;
      u[i++] = front.squash;
      u[i++] = t;
      u[i++] = energy;
      u[i++] = front.swell;
      u[i++] = vw;
      u[i++] = vh;
      u[i++] = gravity;
      u[i++] = warmUp ? 0 : front.glow;
      u[i++] = front.clearRadius;
      u[i++] = warmUp ? 0 : front.rim;
      u[i++] = front.tilt;
      u[i++] = front.ring ? 1 : 0;
      u[i++] = front.hold;
      u[i++] = launched ? 1 : 0;
      u[i++] = front.hairClearRadius;
      u[i++] = vw;
      u[i++] = vh;
      u[i++] = k;
      u[i++] = pd;
      u[i++] = front.hasCleared ? 0 : 1;
      u[i++] = launched ? 1 : 0;
      u[i++] = acting || gravity > 0 ? 1 : 0;
      u[i++] = same ? 1 : 0;
      u[i++] = flags.round ? 1 : 0;
      u[i++] = floor;
      u[i++] = liveRevealed;
      u[i++] = lives.content ? 1 : 0;
      u[i++] = lives.revealed && !same ? 1 : 0;
      u[i++] = st.amplitude;
      u[i++] = st.lensWidth;
      u[i++] = st.aberration;
      u[i++] = acting ? blurR : 0;
      u[i++] = st.blurAhead;
      u[i++] = st.blurBehind;
      u[i++] = NEAR;
      for (let j = 0; j < 27; j++) u[i++] = fx.pal[j];
      u[i++] = fx.palCount;
      u[i++] = fx.ahead[0];
      u[i++] = fx.ahead[1];
      u[i++] = fx.ahead[2];
      u[i++] = fx.behind[0];
      u[i++] = fx.behind[1];
      u[i++] = fx.behind[2];
      u[i++] = st.lead;
      u[i++] = st.tail;
      u[i++] = st.strength;
      u[i++] = st.rimWidth;
      u[i++] = st.rimSoftness;
      u[i++] = st.cornerRadius;
      u[i++] = st.rimUnevenness;
      u[i++] = st.rimPulse;
      u[i++] = st.hairlineWidth;
      u[i++] = st.hairlineOpacity;
      u[i++] = st.hairlineWhite;
      const px = pixelSV.value;
      u[i++] = px.on ? 1 : 0;
      u[i++] = px.cell;
      u[i++] = px.lit;
      u[i++] = px.ghost;
      u[i++] = px.halo;
      u[i++] = px.dust;
      u[i++] = Math.max(px.trail, 0);
      u[i++] = st.anticipation;
      u[i++] = st.linger;
      u[i++] = Math.max(st.rimFade, 0.01);
      u[i++] = front.clearStart;
      u[i++] = front.clearEnd;
      u[i++] = flags.light ? 1 : 0;
      rimLumps(t, vw, vh, st.cornerRadius, st.rimPulse, u, i);

      const none = clearSV.value;
      const c = cs && images === 1 ? cs.shaders : [none, none, none];
      const r = rs && images === 1 && !same ? rs.shaders : c;
      const lc = lives.content ? lives.content.shaders : [none, none, none];
      const lr = lives.revealed && !same ? lives.revealed.shaders : [none, none, none];
      const shader = WAVE_EFFECT.makeShaderWithChildren(u, [
        c[0],
        c[1],
        c[2],
        r[0],
        r[1],
        r[2],
        lc[0],
        lc[1],
        lc[2],
        lr[0],
        lr[1],
        lr[2],
      ]);

      const recorder = Skia.PictureRecorder();
      const canvas = recorder.beginRecording(Skia.XYWHRect(0, 0, box.w, box.h));
      if (warmUp) canvas.clipRect(Skia.XYWHRect(0, 0, 1, 1), ClipOp.Intersect, false);
      const paint = Skia.Paint();
      paint.setShader(shader);
      canvas.drawRect(Skia.XYWHRect(0, 0, box.w, box.h), paint);

      if (!warmUp) {
        const dots = dotsSV.value;
        const spots: number[] = new Array(Math.floor(dots.length / PARTICLE_STRIDE) * 3);
        const n = particleSpots(dots, front, srcSV.value, st, spots);
        const dot = Skia.Paint();
        dot.setColor(Skia.Color(flags.light ? 'black' : 'white'));
        if (px.on) {
          for (let d = 0; d < n; d++) {
            const a = spots[d * 3 + 2];
            if (a <= 0.003) continue;
            dot.setAlphaf(Math.min(a, 1));
            const sidePx = Math.max(
              1,
              Math.round((px.lit * dots[d * PARTICLE_STRIDE + 10]) / st.particleSize),
            );
            const x0 = Math.round(spots[d * 3] * k * pd - sidePx / 2) / pd;
            const y0 = Math.round(spots[d * 3 + 1] * k * pd - sidePx / 2) / pd;
            canvas.drawRect(Skia.XYWHRect(x0, y0, sidePx / pd, sidePx / pd), dot);
          }
        } else {
          dot.setAntiAlias(true);
          canvas.save();
          canvas.scale(k, k);
          for (let d = 0; d < n; d++) {
            const a = spots[d * 3 + 2];
            if (a <= 0.003) continue;
            dot.setAlphaf(Math.min(a, 1));
            canvas.drawCircle(
              spots[d * 3],
              spots[d * 3 + 1],
              dots[d * PARTICLE_STRIDE + 10] / 2,
              dot,
            );
          }
          canvas.restore();
        }
      }
      return recorder.finishRecordingAsPicture();
    });

    const launchAt = resolved.anticipation / duration(resolved);
    const contentStyle = useAnimatedStyle(() => {
      const p = progress.value;
      const flags = flagsSV.value;
      if (flags.same) return { opacity: 1 };
      if (flags.plain) return { opacity: 1 - p };
      if (p <= 0) return { opacity: 1 };
      if (p >= 1) return { opacity: 0 };
      if (fresh.value === 1) return { opacity: p > launchAt ? 0 : 1 };
      return { opacity: 1 - smooth(launchAt, launchAt + (1 - launchAt) * 0.3, p) };
    });

    const showing = restSide ?? 'none';
    return (
      <View
        ref={rootRef}
        collapsable={false}
        style={style}
        onLayout={handleLayout}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchCancel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        {...rest}
      >
        <WaveContext.Provider value={registry}>
          {two && (
            <View
              ref={revealedRef}
              collapsable={false}
              style={StyleSheet.absoluteFill}
              pointerEvents={showing === 'revealed' ? 'auto' : 'none'}
              accessibilityElementsHidden={showing === 'content'}
              importantForAccessibility={showing === 'content' ? 'no-hide-descendants' : 'auto'}
            >
              <SideContext.Provider value={1}>{revealedContent}</SideContext.Provider>
            </View>
          )}
          <Animated.View
            style={[styles.content, contentStyle]}
            pointerEvents={showing === 'content' || (!two && showing !== 'none') ? 'auto' : 'none'}
            accessibilityElementsHidden={two && showing === 'revealed'}
            importantForAccessibility={
              two && showing === 'revealed' ? 'no-hide-descendants' : 'auto'
            }
          >
            <View ref={contentRef} collapsable={false} style={styles.content}>
              <SideContext.Provider value={0}>{children}</SideContext.Provider>
            </View>
          </Animated.View>
        </WaveContext.Provider>
        {size && (
          <Canvas style={StyleSheet.absoluteFill} pointerEvents="none">
            <Picture picture={picture} />
          </Canvas>
        )}
        {overlay != null && (
          <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
            {overlay}
          </View>
        )}
      </View>
    );
  },
);

const styles = StyleSheet.create({
  content: { flexGrow: 1 },
});
