'use client';

import { character, NO_AURA } from '@/lib/agent-character';
import { type AgentFaceProps, useAgentStage } from '@/lib/agent-stage';
import { cn } from '@/lib/utils';

export type TwoEyesProps = AgentFaceProps;

const PASSES = character(`
float maker(vec2 q, float side) { return min(capsule2(q,.065,.021),capsule2(q.yx,.065,.021)); }

void perform() {
  stagePose(1.19,
    vec4(0.0, .025*sin(uT*1.5), -0.16, 0.0),
    vec4(0.0, 0.04, 0.24, .06*uLevel),
    vec4(0.0, 0.055, -0.28, -0.065),
    vec4(.11*gaze().x, 0.0, .1*gaze().x, -0.09),
    vec4(0.0, .095*beat(uB*3.), .26*sin(uB*3.), 0.07),
    vec4(0.0, 0.0, 0.0, -.14*uLevel)
  );
}

float body(vec3 q) { q.xy *= 1.0+0.18*q.z*q.z;
  return sdRoundBox(q, vec3(0.56, 0.45, 0.42), 0.29); }
vec3 surf(vec3 q, vec3 n, vec3 rd, float occ) {
  float ndv = max(dot(n, -rd), 0.0);
  vec3 col = shade(vec3(0.03, 0.03, 0.045), n, rd, 1.0, 0.0, vec3(0.0), occ);
  vec3 rimC = mix(uCol[2], uCol[1], clamp(0.5 + 0.5 * q.x / 0.6, 0.0, 1.0)) * 1.5;
  col += rimC * (tapWave(v) + uL * uLevel * 0.45) * (0.15 + 0.72 * (1.0 - ndv));
  col += rimC * pow(1.0 - ndv, 2.5) * smoothstep(0.3, -0.6, n.y) * (1.2 + 0.6 * voice() + 0.4 * uC);
  float front = smoothstep(0.15, 0.30, q.z);
  vec2 eye = (q.xy - vec2(0.,0.015))/1.28 - gaze()*.06;
  vec2 e = vec2(abs(eye.x)-.16,eye.y);
  float d = sdArc2(e+vec2(0.,.048),1.38,.086,.026);
  float focus = capsule2(rot(.42*sign(eye.x))*e,.055,.030);
  float lens = abs(length(e)-(.06+.032*uLevel))-.019;
  float line = capsule2(e.yx,.064,.019);
  float plus = min(capsule2(e,.067,.02),line);
  d = uI*mix(d,line,blinkK()) + uL*lens + tW()*line + sW()*focus
    + uC*plus + uS*capsule2(e,.02+.078*uLevel,.046);
  d = mix(d,line,tapBeat());
  col = mix(col, vec3(1.7), fillW(d) * front);
  col += mix(uCol[3], vec3(1.0), 0.4) * exp(-max(d, 0.0) * 30.0) * 0.45 * front;
  return col;
}
${NO_AURA}
`);

export function TwoEyes({
  state = 'idle',
  level,
  size = 320,
  interactive = true,
  className,
}: TwoEyesProps) {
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
