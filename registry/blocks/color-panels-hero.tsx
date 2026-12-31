'use client';

import { HeroCopy, type HeroProps, heroFrame } from '@/registry/lib/hero-copy';
import { ShaderPanel } from '@/registry/lib/shader-panel';
import { cn } from '@/registry/lib/utils';

export interface ColorPanelsHeroProps extends HeroProps {
  panels?: number;
  speed?: number;
  tones?: readonly string[];
}

const scene = `
vec4 paint(vec2 uv){
 float wide=size.x/size.y;
 vec2 p=(uv-.5)*vec2(wide,1.);
 float fit=min(1.,wide*1.05)*.86;
 float yaw=.62+pointer.x*.12;
 float cy=cos(yaw),sy=sin(yaw);
 vec3 e=vec3(0.,.1+pointer.y*.12,3.5);
 vec3 d=normalize(vec3(p/fit-vec2(0.,.02),-1.6));
 vec3 eye=vec3(e.y,e.x*cy-e.z*sy,e.x*sy+e.z*cy);
 vec3 ray=vec3(d.y,d.x*cy-d.z*sy,d.x*sy+d.z*cy);
 float spine=-dot(eye.xz,ray.xz)/dot(ray.xz,ray.xz);
 float count=clamp(values.x,3.,9.);
 float turn=time*.11+pointer.y*.4;
 vec3 sum=vec3(0.);
 float cover=0.;
 vec3 through=vec3(1.);
 for(int pass=0;pass<2;pass++){
  for(int i=0;i<9;i++){
   float n=float(i);
   if(n>=count)break;
   float a=n/count*3.14159+turn;
   vec3 along=vec3(cos(a),0.,sin(a));
   vec3 flat_=vec3(-sin(a),0.,cos(a));
   float facing=dot(ray,flat_);
   if(abs(facing)<.0001)continue;
   float hit=-dot(eye,flat_)/facing;
   vec3 spot=eye+ray*hit;
   float across=dot(spot,along);
   bool behind=hit>spine;
   if(behind!=(pass==0))continue;
   float wave=.035*sin(across*2.4+n*1.7+time*.35);
   float high=spot.y+wave;
   float away=smoothstep(.0,1.,high);
   float soft=.006+.04*smoothstep(.3,1.1,abs(across))+.16*away;
   vec2 edge=vec2(1.-abs(across),.98-abs(high));
   float inside=smoothstep(0.,soft,edge.x)*smoothstep(0.,soft*.7,edge.y);
   if(inside<.001)continue;
   float t=abs(across);
   int k=int(mod(n,5.));
   int j=int(mod(n+1.,5.));
   vec3 from=k==0?tones[0]:k==1?tones[1]:k==2?tones[2]:k==3?tones[3]:tones[4];
   vec3 to=j==0?tones[0]:j==1?tones[1]:j==2?tones[2]:j==3?tones[3]:tones[4];
   vec3 c=mix(from,to,smoothstep(-.7,.7,high+t*.3*sign(across)));
   float glance=pow(1.-abs(facing),2.5);
   float rim=smoothstep(.02,.0,min(edge.x,edge.y))*inside;
   float alpha=inside*clamp(mix(.12,.78,t*t)+glance*.42+rim*.35,0.,.96);
   c=mix(c,vec3(1.),glance*(dark>.5?.18:.32)+rim*.35);
   sum=mix(sum,c,alpha);
   cover=alpha+cover*(1.-alpha);
  }
 }
 vec3 c=cover>.001?sum/max(cover,.001):sum;
 c=mix(c,sum,.0);
 vec2 rim2=smoothstep(vec2(0.),vec2(.12,.07),uv)*smoothstep(vec2(0.),vec2(.1,.07),1.-uv);
 cover*=rim2.x*rim2.y;
 c+=(hash(gl_FragCoord.xy)-.5)*.018;
 return vec4(clamp(c,0.,1.),cover);
}`;

export function ColorPanelsHero({
  title,
  text,
  children,
  panels = 6,
  speed = 1,
  tones = ['--ember-via', '--ember-to', '--info', '--success', '--ember-from'],
  className,
}: ColorPanelsHeroProps) {
  return (
    <section data-slot="color-panels-hero" className={cn(heroFrame, className)}>
      <div className="grid items-center @3xl:min-h-[36rem] @3xl:grid-cols-2">
        <HeroCopy
          title={title}
          text={text}
          className="z-10 px-6 pt-10 @3xl:py-14 @3xl:pr-0 @3xl:pl-12 @5xl:pl-16"
        >
          {children}
        </HeroCopy>
        <ShaderPanel
          fragment={scene}
          tones={tones}
          values={[panels]}
          speed={speed}
          settle={3}
          className="h-88 w-full @3xl:h-full"
        />
      </div>
    </section>
  );
}
