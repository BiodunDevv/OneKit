'use client';

import { character } from '@/lib/agent-character';
import { type AgentFaceProps, useAgentStage } from '@/lib/agent-stage';
import { cn } from '@/lib/utils';

export type FaceSlicesProps = AgentFaceProps;

const PASSES = character(`
float maker(vec2 q, float side) { return max(abs(q.x)-.065,abs(abs(q.y)-.041)-.019); }

void perform() {
  stagePose(1.27,
    vec4(0.0, .024*sin(uT), -0.08, 0.0),
    vec4(0.0, 0.0, 0.13, .10*uLevel),
    vec4(0.0, 0.0, -0.21, -0.06),
    vec4(.09*gaze().x, 0.0, 0.0, 0.0),
    vec4(0.0, 0.0, 0.0, -0.04),
    vec4(0.0, 0.0, 0.0, .16*uLevel)
  );
}

float body(vec3 q) {
  float N = 16.0;
  float spread = 1.0 + 0.30 * uC * (0.5 + 0.5 * sin(uB * 2.5));
  vec3 p = q; p.y /= spread;
  float id = floor(p.y * N);
  float sc = (id + 0.5) / N;
  p.x += 0.025 * sin(id * 0.9 + uT * 2.0) * (uI + 2.0 * voice());
  p.x += .10 * tW() * sin(6.*sc+uT*2.);
  p.xz = rot(id * 0.07 * tW() * sin(uT * 0.7)) * p.xz;
  float pop = sW() * exp(-pow((sc - 0.42 * sin(uT * 1.8)) * 7.0, 2.0));
  p.z -= 0.10 * pop + 0.068 * tapWave(vec2(uTap.x, sc));
  float blob = sdEll(p, vec3(0.48, 0.50, 0.44));
  float slab = (abs(fract(p.y * N) - 0.5) - 0.5 * (0.64 + 0.26 * uL)) / N;
  gP = vec3(sc, id, pop);
  return max(blob, slab);
}
vec3 surf(vec3 q, vec3 n, vec3 rd, float occ) {
  float t = smoothstep(-0.48, 0.48, gP.x);
  vec3 base = mix(mix(uCol[1], uCol[2], smoothstep(0.0, 0.55, t)), uCol[3], smoothstep(0.55, 1.0, t));
  vec3 col = shade(base * 0.69, n, rd, 0.9, 0.3, uCol[4] * 0.35, occ);
  float seam = smoothstep(0.55, 0.95, abs(n.y));
  col += mix(uCol[2], uCol[4], t) * seam * (0.55 + 0.6 * voice() + 0.5 * uL * uLevel) + uCol[4] * gP.z * 0.8;
  float band = bandAt(gP.x+.4-.82*fract(uV*.44),.063);
  col += uCol[3]*(uL*band+voice()*beat(16.*gP.x-uV*4.));
  float front = smoothstep(0.12, 0.26, q.z);
  float d = faceD(q.xy - vec2(0.0, -0.02), 0.15);
  col *= 1.0 - 0.84 * front * exp(-max(d, 0.0) * 14.0);
  col *= .1+.9*smoothstep(.0,.067,d);
  col = mix(col, vec3(1.6), fillW(d) * front);
  col += mix(uCol[3], vec3(1.0), 0.4) * exp(-max(d, 0.0) * 35.0) * 0.35 * front;
  return col;
}
vec4 aura(float md) { float g = exp(-md * 9.0) * 0.2; return vec4(uCol[1] * g, g); }

`);

export function FaceSlices({
  state = 'idle',
  level,
  size = 320,
  interactive = true,
  className,
}: FaceSlicesProps) {
  const stage = useAgentStage({
    passes: PASSES,
    state,
    level,
    interactive,
    maxDpr: 1.5,
    settled: 2.2,
  });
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
