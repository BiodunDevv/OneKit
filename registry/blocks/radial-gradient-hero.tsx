'use client';

import { HeroCopy, type HeroProps, heroFrame } from '@/registry/lib/hero-copy';
import { ShaderPanel } from '@/registry/lib/shader-panel';
import { cn } from '@/registry/lib/utils';

export interface RadialGradientHeroProps extends HeroProps {
  height?: number;
  grain?: number;
  tones?: readonly string[];
}

const scene = `
vec4 paint(vec2 uv){
 float wide=size.x/size.y;
 vec2 p=vec2((uv.x-.5)*wide,uv.y);
 float t=clamp(time/2.6,0.,1.);
 float rise=1.-pow(1.-t,3.);
 float power=smoothstep(0.,1.,t);
 float reach=max(.7,wide*.62);
 vec2 middle=vec2(pointer.x*.04,values.x*(.55+.45*rise)-reach);
 float d=length(p-middle)-reach;
 float side=1.-.5*smoothstep(0.,1.,abs(p.x-middle.x)/(wide*.62));
 float disc=1.-smoothstep(-.035,.03,d);
 float out_=max(d+.02,0.);
 float halo=(.58*exp(-out_*9.)+.34*exp(-out_*3.4))*side*smoothstep(1.,.5,uv.y);
 float alpha=(1.-(1.-disc)*(1.-halo))*power;
 float deep=-d/max(values.x,.05);
 vec3 c=mix(tones[0],tones[1],1.-smoothstep(.04,.42,d));
 c=mix(c,tones[2],smoothstep(-.14,.16,deep));
 c=mix(c,mix(tones[2],vec3(1.),.8),smoothstep(.02,.8,deep));
 float dust=hash(gl_FragCoord.xy)-.5;
 c+=dust*(1.5/255.+values.y*.09);
 alpha=clamp(alpha+dust*(1.5/255.)*step(.002,alpha),0.,1.);
 return vec4(c,alpha);
}`;

export function RadialGradientHero({
  title,
  text,
  children,
  height = 0.36,
  grain = 0,
  tones = ['--ember-from', '--ember-via', '--ember-to'],
  className,
}: RadialGradientHeroProps) {
  return (
    <section
      data-slot="radial-gradient-hero"
      className={cn(heroFrame, 'flex min-h-[36rem] flex-col items-center', className)}
    >
      <ShaderPanel
        fragment={scene}
        tones={tones}
        values={[height, grain]}
        moving={false}
        settle={2.7}
        className="absolute inset-0 -z-10"
      />
      <HeroCopy title={title} text={text} centred className="px-6 pt-12 pb-64 @3xl:pt-16">
        {children}
      </HeroCopy>
    </section>
  );
}
