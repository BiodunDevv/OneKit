'use client';

import { type AgentFaceProps, type StagePass, useAgentStage } from '@/lib/agent-stage';
import { cn } from '@/lib/utils';

export type NebulaSphereProps = AgentFaceProps;

const PASSES: StagePass[] = [
  {
    frag: `
vec3 orbHue(float t) {
  t = fract(t) * 3.0;
  float f = fract(t);
  f = f * f * (3.0 - 2.0 * f);
  if (t < 1.0) return mix(uCol[1], uCol[2], f);
  if (t < 2.0) return mix(uCol[2], uCol[3], f);
  return mix(uCol[3], uCol[1], f);
}
vec3 orbGloss(vec2 q, float z, float edge, float t) {
  float r = length(q);
  float a = atan(q.y, q.x) / 6.2831853;
  float fres = pow(1.0 - z, 3.0);
  vec3 g = orbHue(a + 0.15 + t * 0.03) * fres * 0.9;
  g += orbHue(0.6 + t * 0.02) * smoothstep(0.3, 1.0, -q.y) * fres * 1.2;
  g += mix(orbHue(a + 0.3), vec3(1.0), 0.4) * exp(-abs(r - 0.975) / max(edge * 1.4, 0.004)) * 0.45;
  float k = max(dot(vec3(q, z), normalize(vec3(-0.45, 0.6, 0.66))), 0.0);
  g += vec3(pow(k, 60.0) * 1.6 + pow(k, 8.0) * 0.12);
  g += vec3(smoothstep(0.84, 0.93, r) * smoothstep(0.985, 0.94, r) * smoothstep(0.1, 0.75, q.y - 0.3 * q.x) * 0.55);
  return g;
}

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

float flat2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

float swirl(vec2 p) {
  float a = 0.5;
  float s = 0.0;
  for (int i = 0; i < 4; i++) {
    s += a * flat2(p);
    p = p * 2.03 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return s;
}

void main() {
  float wave = uT * 0.03 + uV * 0.12 * (uS - uL);
  vec3 cDark; vec3 cMid; vec3 cLight;
  vec2 hp = v;
  float ht = atan(hp.y, hp.x) / 6.2831853 + length(hp) * 0.5 + uT * 0.02;
  cDark = uCol[0];
  cMid = orbHue(ht);
  cLight = mix(orbHue(ht + 0.33), vec3(1.0), 0.3);
  float res = min(uRes.x, uRes.y);
  vec2 p = v;
  float px = 2.0 / res;
  float R = 0.9 * (1.0 + 0.04 * uLevel * uS);
  vec2 q = p / R;
  float rr = length(q);
  float disc = 1.0 - smoothstep(1.0 - px / R, 1.0 + px / R, rr);
  float z = sqrt(max(0.0, 1.0 - rr * rr));

  float ph = fract((uB / 4.2));
  float progress = clamp(ph / 0.55, 0.0, 1.0);
  float fade = 1.0 - smoothstep(0.8, 0.97, ph);

  vec2 uv = q / (0.55 + 0.45 * z);
  uv /= mix(1.0, 0.55 + 0.45 * progress, uC);
  float wind = (1.2 * uI + 1.6 * uL + (2.4 + 1.8 * sin(uSpin.y * 0.7)) * uK + 1.0 * (uK * uR) + 1.4 * uC + 1.4 * uS) * (1.0 - rr) + uT * 0.25;
  float c = cos(wind);
  float s = sin(wind);
  uv = vec2(uv.x * c - uv.y * s, uv.x * s + uv.y * c);
  uv -= uv / (rr + 0.25) * wave * 0.35;

  vec2 w = uv * 2.2 + 1.4 * vec2(swirl(uv * 1.8 + uT * 0.12), swirl(uv * 1.8 - uT * 0.1 + 4.0));
  float ridge = 1.0 - abs(2.0 * swirl(w) - 1.0);
  float filament = pow(ridge, 5.0 - 2.5 * uLevel);
  float core = exp(-rr * rr * (5.0 - 2.5 * uLevel * (uS + 0.5 * uL) + 4.0 * (uK * uR)));
  float e = clamp(filament * (0.35 + 0.9 * core + 0.5 * uLevel) + core * (0.12 + 0.45 * uLevel), 0.0, 1.0);

  vec2 spot = 0.5 * vec2(sin(uT * 1.6), sin(uT * 2.1 + 1.3));
  float lit = exp(-dot(q - spot, q - spot) * 7.0);
  e = mix(e, clamp(filament * (0.15 + 1.4 * lit) + lit * 0.12, 0.0, 1.0), (uK * uR));

  float front = progress * 1.1;
  float grown = (1.0 - smoothstep(front - 0.15, front, rr)) * fade;
  float edge = exp(-pow((rr - front + 0.06) / 0.08, 2.0)) * fade;
  e = mix(e, clamp(e * grown + filament * edge * 0.6, 0.0, 1.0), uC);

  vec3 col = mix(cDark * 0.35, cMid, smoothstep(0.0, 0.5, e));
  col = mix(col, cLight, smoothstep(0.45, 1.0, e));
  col += orbGloss(q, z, px / R, uT);

    o = vec4(clamp(col, 0.0, 1.0) * disc, disc);
}
`,
  },
];

export function NebulaSphere({
  state = 'idle',
  level,
  size = 320,
  interactive = true,
  className,
}: NebulaSphereProps) {
  const stage = useAgentStage({ passes: PASSES, state, level, interactive });
  return (
    <div
      ref={stage}
      role="img"
      aria-label={`AI agent, ${state}`}
      className={cn('relative aspect-square shrink-0 select-none', className)}
      style={{ width: size }}
    />
  );
}
