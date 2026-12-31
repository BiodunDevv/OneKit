'use client';

import { HeroCopy, type HeroProps, heroFrame } from '@/registry/lib/hero-copy';
import { ShaderPanel } from '@/registry/lib/shader-panel';
import { cn } from '@/registry/lib/utils';

export interface LiquidMetalHeroProps extends HeroProps {
  speed?: number;
  tint?: number;
  tones?: readonly [string, string];
}

const scene = `
float join(float a,float b,float k){
 float h=clamp(.5+.5*(b-a)/k,0.,1.);
 return mix(b,a,h)-k*h*(1.-h);
}
vec3 drops[6];
float shape(vec3 p){
 float d=length(p-drops[0])-.62;
 d=join(d,length(p-drops[1])-.40,.42);
 d=join(d,length(p-drops[2])-.34,.40);
 d=join(d,length(p-drops[3])-.27,.36);
 d=join(d,length(p-drops[4])-.20,.34);
 d=join(d,length(p-drops[5])-.17*near,.30*near+.001);
 return d;
}
vec3 facing(vec3 p){
 vec2 e=vec2(.002,-.002);
 return normalize(e.xyy*shape(p+e.xyy)+e.yyx*shape(p+e.yyx)+e.yxy*shape(p+e.yxy)+e.xxx*shape(p+e.xxx));
}
vec3 room(vec3 d){
 float up=d.y;
 float bend=.12*sin(d.x*3.+time*.12)+.08*sin(d.z*4.);
 float sky=smoothstep(-.05,.95,up+bend);
 float floor_=smoothstep(.02,-.75,up+bend);
 vec3 c=mix(vec3(.93),vec3(.42,.44,.47),sky);
 c=mix(c,vec3(.05,.055,.065),smoothstep(.10,.0,up+bend)*(1.-floor_));
 c=mix(c,vec3(.62,.63,.65),floor_);
 float lamp=smoothstep(.55,.62,d.x*.55+up*.8)*smoothstep(.95,.88,d.x*.55+up*.8);
 c+=lamp*.75;
 float strip=smoothstep(.09,.05,abs(d.x*.8-up*.35+.5));
 c+=strip*.55;
 c=mix(c,tones[0],values.x*smoothstep(-.1,.8,-d.x+up*.3)*.65);
 c=mix(c,tones[1],values.x*floor_*.8);
 return c;
}
vec4 paint(vec2 uv){
 vec2 p=(uv*2.-1.)*vec2(size.x/size.y,1.);
 float t=time*.42;
 drops[0]=vec3(.08*sin(t*.7),.05*sin(t*.9),0.);
 drops[1]=vec3(.86*cos(t*.62+.4),.30*sin(t*.8),.25*sin(t*.62));
 drops[2]=vec3(-.92*cos(t*.47),.34*cos(t*.71+1.),.3*sin(t*.47));
 drops[3]=vec3(.75*sin(t*.55+2.),.56*cos(t*.55),.1);
 drops[4]=vec3(-1.18*sin(t*.38+.8),-.42*cos(t*.5),.1);
 drops[5]=vec3(pointer*vec2(size.x/size.y,1.)*.92,.35);
 vec3 eye=vec3(0.,0.,4.);
 vec3 ray=normalize(vec3(p*.92,-3.4));
 float far=2.2,least=9.;
 bool hit=false;
 for(int i=0;i<44;i++){
  float d=shape(eye+ray*far);
  least=min(least,d);
  if(d<.0025){hit=true;break;}
  far+=d*.92;
  if(far>6.)break;
 }
 float pixel=2.6/size.y;
 if(!hit){
  float edge=1.-smoothstep(0.,pixel,least);
  if(edge<.01)return vec4(0.);
  return vec4(vec3(.3),edge*.6);
 }
 vec3 spot=eye+ray*far;
 vec3 n=facing(spot);
 float fine=noise(spot.xy*7.+time*.1)-.5;
 n=normalize(n+fine*.02);
 vec3 c=room(reflect(ray,n));
 float rim=pow(1.-max(0.,dot(n,-ray)),3.);
 c=mix(c,room(vec3(n.x,n.y*.4,-.6)),rim*.5);
 c*=.9+.2*n.y;
 float close=shape(spot+n*.28)/.28;
 c*=.55+.45*clamp(close,0.,1.);
 c=pow(clamp(c,0.,1.6)/1.12,vec3(1.18));
 c=clamp(c+(hash(gl_FragCoord.xy)-.5)*.012,0.,1.);
 return vec4(c,1.);
}`;

export function LiquidMetalHero({
  title,
  text,
  children,
  speed = 1,
  tint = 0.35,
  tones = ['--ember-via', '--info'],
  className,
}: LiquidMetalHeroProps) {
  return (
    <section
      data-slot="liquid-metal-hero"
      className={cn(heroFrame, 'flex min-h-[38rem] flex-col items-center', className)}
    >
      <ShaderPanel
        fragment={scene}
        tones={tones}
        values={[tint]}
        speed={speed}
        className="h-[clamp(17rem,38cqw,24rem)] w-full"
      />
      <HeroCopy title={title} text={text} centred className="px-6 pb-12">
        {children}
      </HeroCopy>
    </section>
  );
}
