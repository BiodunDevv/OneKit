'use client';

import { type ShaderBackgroundProps, type StagePass, useAgentStage } from '@/lib/agent-stage';
import { cn } from '@/lib/utils';

const COLORS = {
  light: [
    'color-mix(in oklab, var(--primary) 85%, white)',
    'color-mix(in oklab, var(--primary) 60%, white)',
    'color-mix(in oklab, var(--ember-via) 75%, white)',
    'var(--ember-to)',
  ],
  dark: [
    'color-mix(in oklab, var(--primary) 55%, black)',
    'var(--primary)',
    'var(--ember-via)',
    'var(--ember-to)',
  ],
};

const PASSES: StagePass[] = [
  {
    frag: `
vec4 liquid(vec2 p) {
  float t = uT * (0.16 + 0.34 * uK), lift = smoothstep(0.04, 0.80, p.x);
  float y = p.y + 0.055 * sin(p.x * 6.0 + t * 2.0) + 0.030 * sin(p.x * 15.0 - t * 3.1) + 0.16 * (noise(vec3(p.x * 4.0, p.y * 1.6, t * 1.6)) - 0.5);
  y += uLevel * 0.16 * sin(p.x * 13.0 + uV * 2.4) + (uK + uC) * 0.035 * sin(p.x * 18.0 - uT * 3.0);
  y -= uC * 0.20 * smoothstep(0.0, 5.0, uB);
  float mx = uMouse.x * min(uRes.x, uRes.y) / uRes.x * 0.5 + 0.5;
  y -= 0.16 * uHover * exp(-pow((p.x - mx) * 7.0, 2.0));
  float v = (y - mix(-0.16, 0.48, lift)) / mix(1.0, 0.46, lift);
  float ridge = mix(-0.10, 3.2, smoothstep(0.02, 0.36, p.x + 0.04 * sin(t * 1.7)));
  float body = smoothstep(-0.012, 0.03, v) * smoothstep(0.0, 0.05, ridge - y);
  vec3 hue = ramp(p.x * 1.22 - 0.22), white = vec3(0.97, 0.98, 1.0);
  vec3 silver = mix(vec3(0.66, 0.68, 0.74), hue, 0.22), deep = uLight > 0.5 ? mix(white, hue, 0.30) : vec3(0.02, 0.022, 0.035);
  float roll = 0.5 + 0.5 * sin(v * 24.0 - 1.2 + 1.5 * sin(p.x * 8.0 - t));
  vec3 c = mix(deep, silver * (0.55 + 0.55 * roll), smoothstep(-0.02, 0.26, v));
  vec3 black = hue * (uLight > 0.5 ? 0.24 : 0.04);
  float w1 = smoothstep(0.268, 0.292, v) * smoothstep(0.338, 0.310, v);
  c = mix(c, black, smoothstep(0.215, 0.255, v) * 0.75);
  c = mix(c, white, w1);
  c = mix(c, black, smoothstep(0.318, 0.345, v));
  float far = max(v - 0.40, 0.0) * mix(1.0, 0.62, lift);
  vec3 rich = uLight > 0.5 ? hue * mix(0.88, 0.98, lift) : hue * hue * mix(0.62, 0.85, lift);
  vec3 high = mix(white, mix(white, hue, 0.45), smoothstep(0.015, 0.14, far));
  high = mix(high, hue, smoothstep(0.10, 0.34, far));
  high = mix(high, rich, smoothstep(0.28, 0.66, far));
  float bow = 0.020 * sin(p.x * 11.0 + t * 1.3);
  high *= 1.0 - 0.62 * exp(-pow((far - 0.085 - bow) * 46.0, 2.0)) * (1.0 - 0.55 * lift);
  high = mix(high, white, 0.75 * exp(-pow((far - 0.125 - bow) * 44.0, 2.0)) * (1.0 - 0.7 * lift));
  high *= 1.0 - 0.38 * exp(-pow((far - 0.30 + 1.5 * bow) * 15.0, 2.0));
  high = mix(high, mix(white, hue, 0.35), 0.55 * exp(-pow((far - 0.40 + 1.5 * bow) * 17.0, 2.0)));
  c = mix(c, high, smoothstep(0.385, 0.415, v));
  c = mix(c, white, smoothstep(0.10, 0.02, ridge - y) * smoothstep(0.0, 0.03, ridge - y) * 0.8);
  return vec4(c, body);
}
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float css = uRes.x / uDpr, n = clamp(floor(css / 150.0), 3.0, 14.0), top = uRes.x > uRes.y ? 0.43 : 0.50;
  float k = uv.x * n, i = floor(k), f = fract(k) - 0.5, w = uDpr / (uRes.x / n);
  vec2 p = vec2((i + 0.5) / n, uv.y / top);
  float edge = f * f * 4.0, e2 = edge * edge;
  p.x += f / n * (0.55 + 0.85 * e2);
  p.y += 0.050 * e2 * (0.35 + smoothstep(0.50, 1.0, uv.y) * 4.6) - 0.018;
  vec3 sum = vec3(0.0), all = vec3(0.0);
  float a = 0.0;
  for (int j = 0; j < 9; j++) {
    float s = float(j) / 8.0 - 0.5;
    vec3 band = max(vec3(1.0 - abs(s + 0.42) * 2.6, 1.0 - abs(s) * 2.6, 1.0 - abs(s - 0.42) * 2.6), 0.0);
    vec4 l = liquid(p + vec2(s * 0.022 * f, s * (0.013 + 0.026 * e2)));
    sum += band * mix(vec3(uLight), l.rgb, l.a);
    all += band;
    a = max(a, l.a);
  }
  vec3 c = sum / all;
  float side = smoothstep(0.5 - w * 7.0, 0.5, abs(f));
  c *= 1.0 - 0.35 * side * step(0.0, f);
  c += 0.10 * a * side * step(f, 0.0);
  c = mix(c, vec3(uLight), smoothstep(0.5 - w * 1.2, 0.5 - w * 0.2, abs(f)) * 0.8);
  float pass = exp(-pow(((i + 0.5) / n - fract(uT * 0.32) * 1.3 + 0.15) * 4.0, 2.0));
  c = mix(c, vec3(1.0), 0.32 * uK * pass * a);
  vec2 glow = (gl_FragCoord.xy - uBox.xy - vec2(0.0, 130.0 * uDpr)) / (vec2(340.0, 190.0) * uDpr);
  if (uBox.z > 0.0) c = mix(c, vec3(uLight), exp(-dot(glow, glow) * 1.2) * 0.72);
  o = vec4((clamp(c, 0.0, 1.0) + grain()) * a, a);
}
`,
  },
];

export function LiquidTiles({
  state = 'idle',
  level,
  colors,
  speed,
  interactive,
  className,
  children,
}: ShaderBackgroundProps) {
  const ref = useAgentStage({
    passes: PASSES,
    state,
    level,
    colors: colors ?? COLORS,
    speed,
    interactive,
    behind: true,
    maxDpr: 2,
  });
  return (
    <div ref={ref} className={cn('relative isolate overflow-hidden', className)}>
      {children}
    </div>
  );
}
