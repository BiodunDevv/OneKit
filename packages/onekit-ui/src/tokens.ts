/** The one place OneKit's colours are defined. CSS and the registry theme are generated from here. */

export type TokenName =
  | 'background'
  | 'foreground'
  | 'card'
  | 'card-foreground'
  | 'popover'
  | 'popover-foreground'
  | 'primary'
  | 'primary-foreground'
  | 'secondary'
  | 'secondary-foreground'
  | 'muted'
  | 'muted-foreground'
  | 'accent'
  | 'accent-foreground'
  | 'destructive'
  | 'destructive-foreground'
  | 'success'
  | 'success-foreground'
  | 'warning'
  | 'warning-foreground'
  | 'info'
  | 'info-foreground'
  | 'border'
  | 'input'
  | 'ring'
  | 'ember-from'
  | 'ember-via'
  | 'ember-to'
  | 'ember-foreground'
  | 'chart-1'
  | 'chart-2'
  | 'chart-3'
  | 'chart-4'
  | 'chart-5'
  | 'sidebar'
  | 'sidebar-foreground'
  | 'sidebar-primary'
  | 'sidebar-primary-foreground'
  | 'sidebar-accent'
  | 'sidebar-accent-foreground'
  | 'sidebar-border'
  | 'sidebar-ring';

export type Theme = Record<TokenName, string>;
export type Mode = 'light' | 'dark';

export const radius: string = '0.625rem';

type Base = {
  background: string;
  foreground: string;
  card: string;
  primary: string;
  onPrimary: string;
  quiet: string;
  mutedForeground: string;
  border: string;
  input: string;
  ring: string;
  destructive: string;
  success: string;
  warning: string;
  onWarning: string;
  info: string;
};

const emberStops = {
  'ember-from': 'oklch(0.546 0.183 33)',
  'ember-via': 'oklch(0.673 0.189 39)',
  'ember-to': 'oklch(0.818 0.156 74)',
  'ember-foreground': 'oklch(0.18 0.028 54)',
};

function theme(b: Base): Theme {
  return {
    background: b.background,
    foreground: b.foreground,
    card: b.card,
    'card-foreground': b.foreground,
    popover: b.card,
    'popover-foreground': b.foreground,
    primary: b.primary,
    'primary-foreground': b.onPrimary,
    secondary: b.quiet,
    'secondary-foreground': b.foreground,
    muted: b.quiet,
    'muted-foreground': b.mutedForeground,
    accent: b.quiet,
    'accent-foreground': b.foreground,
    destructive: b.destructive,
    'destructive-foreground': b.onPrimary,
    success: b.success,
    'success-foreground': b.onPrimary,
    warning: b.warning,
    'warning-foreground': b.onWarning,
    info: b.info,
    'info-foreground': b.onPrimary,
    border: b.border,
    input: b.input,
    ring: b.ring,
    ...emberStops,
    'chart-1': emberStops['ember-via'],
    'chart-2': b.primary,
    'chart-3': b.success,
    'chart-4': b.info,
    'chart-5': b.warning,
    sidebar: b.card,
    'sidebar-foreground': b.foreground,
    'sidebar-primary': b.primary,
    'sidebar-primary-foreground': b.onPrimary,
    'sidebar-accent': b.quiet,
    'sidebar-accent-foreground': b.foreground,
    'sidebar-border': b.border,
    'sidebar-ring': b.ring,
  };
}

export const themes: Record<Mode, Theme> = {
  light: theme({
    background: 'oklch(0.945 0.019 83)',
    foreground: 'oklch(0.204 0.014 72)',
    card: 'oklch(0.977 0.013 87)',
    primary: 'oklch(0.255 0.059 267)',
    onPrimary: 'oklch(0.977 0.013 87)',
    quiet: 'oklch(0.912 0.026 85)',
    mutedForeground: 'oklch(0.454 0.026 81)',
    border: 'oklch(0.861 0.033 83)',
    input: 'oklch(0.584 0.032 83)',
    ring: 'oklch(0.499 0.155 38)',
    destructive: 'oklch(0.455 0.171 14)',
    success: 'oklch(0.469 0.108 151)',
    warning: 'oklch(0.817 0.15 83)',
    onWarning: 'oklch(0.242 0.05 83)',
    info: 'oklch(0.449 0.079 233)',
  }),
  dark: theme({
    background: 'oklch(0.098 0.004 286)',
    foreground: 'oklch(0.953 0.016 86)',
    card: 'oklch(0.183 0.01 276)',
    primary: 'oklch(0.953 0.016 86)',
    onPrimary: 'oklch(0.141 0.006 71)',
    quiet: 'oklch(0.246 0.017 280)',
    mutedForeground: 'oklch(0.725 0.012 90)',
    border: 'oklch(0.3 0.016 280)',
    input: 'oklch(0.549 0.025 280)',
    ring: 'oklch(0.798 0.13 52)',
    destructive: 'oklch(0.761 0.142 21)',
    success: 'oklch(0.768 0.128 152)',
    warning: 'oklch(0.843 0.141 86)',
    onWarning: 'oklch(0.202 0.041 88)',
    info: 'oklch(0.783 0.082 225)',
  }),
};

export type PresetName =
  | 'ember'
  | 'navy'
  | 'cobalt'
  | 'teal'
  | 'forest'
  | 'rose'
  | 'graphite'
  | 'ocean'
  | 'emerald'
  | 'espresso'
  | 'slate'
  | 'onyx'
  | 'olive';

type Accent = { primary: string; ring: string; onPrimary?: string; destructive?: string };

const onDeep = 'oklch(0.975 0.008 85)';
const onPale = 'oklch(0.141 0.006 71)';

function accent(
  light: Accent,
  dark: Accent,
  from: string,
  via: string,
  to: string,
  onStops: string,
): Record<Mode, Partial<Theme>> {
  const mode = ({ primary, ring, onPrimary, destructive }: Accent): Partial<Theme> => ({
    primary,
    ...(onPrimary && {
      'primary-foreground': onPrimary,
      'sidebar-primary-foreground': onPrimary,
    }),
    ...(destructive && { destructive }),
    'sidebar-primary': primary,
    ring,
    'sidebar-ring': ring,
    'ember-from': from,
    'ember-via': via,
    'ember-to': to,
    'ember-foreground': onStops,
    'chart-1': via,
    'chart-2': primary,
  });
  return { light: mode(light), dark: mode(dark) };
}

/** What each preset changes. Ember is the default, so it changes nothing. */
export const presets: Record<PresetName, Record<Mode, Partial<Theme>>> = {
  ember: { light: {}, dark: {} },
  navy: accent(
    { primary: 'oklch(0.255 0.059 267)', ring: 'oklch(0.499 0.155 38)' },
    { primary: 'oklch(0.953 0.016 86)', onPrimary: onPale, ring: 'oklch(0.798 0.13 52)' },
    emberStops['ember-from'],
    emberStops['ember-via'],
    emberStops['ember-to'],
    emberStops['ember-foreground'],
  ),
  cobalt: accent(
    { primary: 'oklch(0.42 0.18 264)', ring: 'oklch(0.5 0.11 65)' },
    { primary: 'oklch(0.52 0.17 264)', onPrimary: onDeep, ring: 'oklch(0.83 0.14 80)' },
    'oklch(0.66 0.15 65)',
    'oklch(0.79 0.155 75)',
    'oklch(0.9 0.13 95)',
    'oklch(0.19 0.04 70)',
  ),
  teal: accent(
    { primary: 'oklch(0.38 0.068 205)', ring: 'oklch(0.5 0.16 30)' },
    { primary: 'oklch(0.5 0.085 200)', onPrimary: onDeep, ring: 'oklch(0.76 0.14 30)' },
    'oklch(0.6 0.17 28)',
    'oklch(0.72 0.155 35)',
    'oklch(0.85 0.1 55)',
    'oklch(0.18 0.035 30)',
  ),
  forest: accent(
    { primary: 'oklch(0.34 0.075 158)', ring: 'oklch(0.48 0.1 80)' },
    { primary: 'oklch(0.5 0.1 155)', onPrimary: onDeep, ring: 'oklch(0.85 0.13 90)' },
    'oklch(0.66 0.12 75)',
    'oklch(0.81 0.14 88)',
    'oklch(0.91 0.12 100)',
    'oklch(0.2 0.045 90)',
  ),
  rose: accent(
    {
      primary: 'oklch(0.37 0.13 12)',
      ring: 'oklch(0.47 0.13 12)',
      destructive: 'oklch(0.51 0.18 35)',
    },
    {
      primary: 'oklch(0.48 0.15 12)',
      onPrimary: onDeep,
      ring: 'oklch(0.8 0.08 15)',
      destructive: 'oklch(0.76 0.15 40)',
    },
    'oklch(0.64 0.11 12)',
    'oklch(0.76 0.08 16)',
    'oklch(0.89 0.04 30)',
    'oklch(0.2 0.05 12)',
  ),
  graphite: accent(
    { primary: 'oklch(0.24 0.008 260)', ring: 'oklch(0.47 0.13 135)' },
    { primary: 'oklch(0.94 0.004 260)', onPrimary: onPale, ring: 'oklch(0.87 0.2 125)' },
    'oklch(0.72 0.17 135)',
    'oklch(0.85 0.21 125)',
    'oklch(0.93 0.17 110)',
    'oklch(0.2 0.05 130)',
  ),
  ocean: accent(
    { primary: 'oklch(0.38 0.098 245)', ring: 'oklch(0.49 0.09 220)' },
    { primary: 'oklch(0.5 0.11 240)', onPrimary: onDeep, ring: 'oklch(0.83 0.11 210)' },
    'oklch(0.62 0.11 225)',
    'oklch(0.76 0.12 215)',
    'oklch(0.89 0.08 200)',
    'oklch(0.19 0.04 230)',
  ),
  emerald: accent(
    { primary: 'oklch(0.4 0.09 165)', ring: 'oklch(0.48 0.09 75)' },
    { primary: 'oklch(0.5 0.095 165)', onPrimary: onDeep, ring: 'oklch(0.84 0.1 85)' },
    'oklch(0.66 0.1 75)',
    'oklch(0.79 0.1 80)',
    'oklch(0.9 0.07 90)',
    'oklch(0.2 0.035 75)',
  ),
  espresso: accent(
    { primary: 'oklch(0.32 0.05 50)', ring: 'oklch(0.49 0.11 55)' },
    { primary: 'oklch(0.52 0.07 55)', onPrimary: onDeep, ring: 'oklch(0.8 0.11 65)' },
    'oklch(0.6 0.11 50)',
    'oklch(0.73 0.11 62)',
    'oklch(0.86 0.08 80)',
    'oklch(0.18 0.03 55)',
  ),
  slate: accent(
    { primary: 'oklch(0.36 0.04 250)', ring: 'oklch(0.48 0.11 245)' },
    { primary: 'oklch(0.5 0.055 250)', onPrimary: onDeep, ring: 'oklch(0.79 0.1 240)' },
    'oklch(0.62 0.11 245)',
    'oklch(0.75 0.1 235)',
    'oklch(0.89 0.06 225)',
    'oklch(0.19 0.035 245)',
  ),
  onyx: accent(
    { primary: 'oklch(0.22 0.006 80)', ring: 'oklch(0.48 0.095 80)' },
    { primary: 'oklch(0.93 0.008 85)', onPrimary: onPale, ring: 'oklch(0.83 0.12 85)' },
    'oklch(0.64 0.11 75)',
    'oklch(0.77 0.125 82)',
    'oklch(0.9 0.09 92)',
    'oklch(0.19 0.035 80)',
  ),
  olive: accent(
    { primary: 'oklch(0.39 0.07 115)', ring: 'oklch(0.49 0.13 42)' },
    { primary: 'oklch(0.5 0.085 115)', onPrimary: onDeep, ring: 'oklch(0.77 0.12 45)' },
    'oklch(0.58 0.13 40)',
    'oklch(0.71 0.12 48)',
    'oklch(0.85 0.08 65)',
    'oklch(0.17 0.03 45)',
  ),
};

export type SurfaceName =
  | 'paper'
  | 'neumorph'
  | 'glass'
  | 'clay'
  | 'brutal'
  | 'skeuo'
  | 'flat'
  | 'material'
  | 'outline'
  | 'retro'
  | 'minimal'
  | 'sketch';

type Surface = Pick<Base, 'background' | 'card' | 'quiet' | 'mutedForeground' | 'border' | 'input'>;

function surface(s: Surface): Partial<Theme> {
  return {
    background: s.background,
    card: s.card,
    popover: s.card,
    secondary: s.quiet,
    muted: s.quiet,
    accent: s.quiet,
    'muted-foreground': s.mutedForeground,
    border: s.border,
    input: s.input,
    sidebar: s.card,
    'sidebar-accent': s.quiet,
    'sidebar-border': s.border,
  };
}

const paper = (mode: Mode): Partial<Theme> => {
  const t = themes[mode];
  return surface({
    background: t.background,
    card: t.card,
    quiet: t.muted,
    mutedForeground: t['muted-foreground'],
    border: t.border,
    input: t.input,
  });
};

/** Page styles. Paper repeats the default, so it can be picked again. */
export const surfaces: Record<SurfaceName, Record<Mode, Partial<Theme>>> = {
  paper: { light: paper('light'), dark: paper('dark') },
  neumorph: {
    light: surface({
      background: 'oklch(0.935 0.008 255)',
      card: 'oklch(0.935 0.008 255)',
      quiet: 'oklch(0.905 0.011 255)',
      mutedForeground: 'oklch(0.42 0.025 260)',
      border: 'oklch(0.9 0.012 255)',
      input: 'oklch(0.55 0.02 260)',
    }),
    dark: surface({
      background: 'oklch(0.235 0.012 260)',
      card: 'oklch(0.235 0.012 260)',
      quiet: 'oklch(0.285 0.014 260)',
      mutedForeground: 'oklch(0.76 0.015 260)',
      border: 'oklch(0.28 0.014 260)',
      input: 'oklch(0.6 0.02 260)',
    }),
  },
  glass: {
    light: surface({
      background: 'oklch(0.935 0.006 255)',
      card: 'oklch(0.985 0.003 255)',
      quiet: 'oklch(0.9 0.01 255)',
      mutedForeground: 'oklch(0.42 0.02 260)',
      border: 'oklch(0.87 0.01 255)',
      input: 'oklch(0.55 0.02 255)',
    }),
    dark: surface({
      background: 'oklch(0.165 0.006 260)',
      card: 'oklch(0.235 0.008 260)',
      quiet: 'oklch(0.29 0.009 260)',
      mutedForeground: 'oklch(0.78 0.01 260)',
      border: 'oklch(0.33 0.009 260)',
      input: 'oklch(0.6 0.012 260)',
    }),
  },
  clay: {
    light: surface({
      background: 'oklch(0.94 0.022 55)',
      card: 'oklch(0.972 0.014 60)',
      quiet: 'oklch(0.91 0.03 50)',
      mutedForeground: 'oklch(0.43 0.04 45)',
      border: 'oklch(0.89 0.03 50)',
      input: 'oklch(0.56 0.05 45)',
    }),
    dark: surface({
      background: 'oklch(0.215 0.022 40)',
      card: 'oklch(0.27 0.026 40)',
      quiet: 'oklch(0.32 0.03 40)',
      mutedForeground: 'oklch(0.79 0.025 55)',
      border: 'oklch(0.34 0.03 40)',
      input: 'oklch(0.61 0.04 45)',
    }),
  },
  brutal: {
    light: surface({
      background: 'oklch(0.965 0.035 95)',
      card: 'oklch(0.995 0 0)',
      quiet: 'oklch(0.925 0.06 95)',
      mutedForeground: 'oklch(0.36 0.02 90)',
      border: 'oklch(0.2 0 0)',
      input: 'oklch(0.2 0 0)',
    }),
    dark: surface({
      background: 'oklch(0.165 0 0)',
      card: 'oklch(0.215 0 0)',
      quiet: 'oklch(0.29 0 0)',
      mutedForeground: 'oklch(0.8 0 0)',
      border: 'oklch(0.86 0 0)',
      input: 'oklch(0.86 0 0)',
    }),
  },
  skeuo: {
    light: surface({
      background: 'oklch(0.905 0.008 80)',
      card: 'oklch(0.958 0.008 85)',
      quiet: 'oklch(0.875 0.012 80)',
      mutedForeground: 'oklch(0.4 0.02 70)',
      border: 'oklch(0.82 0.012 80)',
      input: 'oklch(0.52 0.02 70)',
    }),
    dark: surface({
      background: 'oklch(0.2 0.006 70)',
      card: 'oklch(0.262 0.008 70)',
      quiet: 'oklch(0.315 0.01 70)',
      mutedForeground: 'oklch(0.78 0.012 80)',
      border: 'oklch(0.35 0.01 70)',
      input: 'oklch(0.6 0.015 75)',
    }),
  },
  flat: {
    light: surface({
      background: 'oklch(0.99 0.002 260)',
      card: 'oklch(0.952 0.006 260)',
      quiet: 'oklch(0.915 0.008 260)',
      mutedForeground: 'oklch(0.43 0.02 260)',
      border: 'oklch(0.915 0.008 260)',
      input: 'oklch(0.58 0.02 260)',
    }),
    dark: surface({
      background: 'oklch(0.17 0.004 260)',
      card: 'oklch(0.225 0.005 260)',
      quiet: 'oklch(0.28 0.006 260)',
      mutedForeground: 'oklch(0.77 0.01 260)',
      border: 'oklch(0.28 0.006 260)',
      input: 'oklch(0.58 0.012 260)',
    }),
  },
  material: {
    light: surface({
      background: 'oklch(0.962 0.007 275)',
      card: 'oklch(0.995 0.002 275)',
      quiet: 'oklch(0.928 0.012 275)',
      mutedForeground: 'oklch(0.43 0.025 275)',
      border: 'oklch(0.92 0.01 275)',
      input: 'oklch(0.57 0.025 275)',
    }),
    dark: surface({
      background: 'oklch(0.18 0.008 275)',
      card: 'oklch(0.235 0.012 275)',
      quiet: 'oklch(0.29 0.016 275)',
      mutedForeground: 'oklch(0.78 0.015 275)',
      border: 'oklch(0.29 0.012 275)',
      input: 'oklch(0.6 0.02 275)',
    }),
  },
  outline: {
    light: surface({
      background: 'oklch(0.985 0.003 90)',
      card: 'oklch(0.985 0.003 90)',
      quiet: 'oklch(0.95 0.004 90)',
      mutedForeground: 'oklch(0.42 0.008 90)',
      border: 'oklch(0.72 0.008 90)',
      input: 'oklch(0.55 0.01 90)',
    }),
    dark: surface({
      background: 'oklch(0.16 0 0)',
      card: 'oklch(0.16 0 0)',
      quiet: 'oklch(0.23 0 0)',
      mutedForeground: 'oklch(0.77 0 0)',
      border: 'oklch(0.42 0 0)',
      input: 'oklch(0.6 0 0)',
    }),
  },
  retro: {
    light: surface({
      background: 'oklch(0.9 0.012 200)',
      card: 'oklch(0.925 0.006 100)',
      quiet: 'oklch(0.875 0.008 100)',
      mutedForeground: 'oklch(0.33 0.02 100)',
      border: 'oklch(0.55 0.015 100)',
      input: 'oklch(0.45 0.02 100)',
    }),
    dark: surface({
      background: 'oklch(0.215 0.025 200)',
      card: 'oklch(0.285 0.008 100)',
      quiet: 'oklch(0.34 0.01 100)',
      mutedForeground: 'oklch(0.82 0.01 100)',
      border: 'oklch(0.5 0.012 100)',
      input: 'oklch(0.66 0.015 100)',
    }),
  },
  minimal: {
    light: surface({
      background: 'oklch(0.99 0 0)',
      card: 'oklch(0.99 0 0)',
      quiet: 'oklch(0.955 0 0)',
      mutedForeground: 'oklch(0.44 0 0)',
      border: 'oklch(0.91 0 0)',
      input: 'oklch(0.58 0 0)',
    }),
    dark: surface({
      background: 'oklch(0.145 0 0)',
      card: 'oklch(0.145 0 0)',
      quiet: 'oklch(0.22 0 0)',
      mutedForeground: 'oklch(0.74 0 0)',
      border: 'oklch(0.27 0 0)',
      input: 'oklch(0.58 0 0)',
    }),
  },
  sketch: {
    light: surface({
      background: 'oklch(0.97 0.012 90)',
      card: 'oklch(0.985 0.008 90)',
      quiet: 'oklch(0.935 0.016 88)',
      mutedForeground: 'oklch(0.42 0.02 70)',
      border: 'oklch(0.45 0.02 70)',
      input: 'oklch(0.4 0.02 70)',
    }),
    dark: surface({
      background: 'oklch(0.19 0.008 80)',
      card: 'oklch(0.225 0.01 80)',
      quiet: 'oklch(0.29 0.012 80)',
      mutedForeground: 'oklch(0.8 0.012 85)',
      border: 'oklch(0.68 0.012 85)',
      input: 'oklch(0.72 0.012 85)',
    }),
  },
};
