'use client';

import { useEffect, useRef, useState } from 'react';
import { HeroCopy, type HeroProps, heroFrame } from '@/registry/lib/hero-copy';
import { ShaderPanel } from '@/registry/lib/shader-panel';
import { cn } from '@/registry/lib/utils';

export interface DitheringHeroProps extends HeroProps {
  src?: string;
  alt?: string;
  water?: number;
  grain?: number;
  speed?: number;
  tones?: readonly [string, string];
}

const bayer = `
float bayer(vec2 p){
 vec2 c=mod(p,8.);
 float v=0.,w=16.;
 for(int i=0;i<3;i++){
  vec2 b=mod(floor(c/pow(2.,float(i))),2.);
  v+=mod(b.x*2.+b.y*3.,4.)*w;
  w*=.25;
 }
 return (v+.5)/21.5/3.;
}`;

const scene = `
${bayer}
float ridge(float x,float seed,float rough){
 return noise(vec2(x*1.1+seed,seed))*.62+noise(vec2(x*2.7+seed*2.,seed))*.28+noise(vec2(x*rough+seed,3.))*.05;
}
vec4 paint(vec2 uv){
 float cell=max(2.,values.x);
 vec2 px=floor(uv*size/cell);
 vec2 q=(px+.5)*cell/size;
 float wide=size.x/size.y;
 vec2 p=vec2((q.x-.5)*wide,q.y);
 float x=p.x+time*.008;
 vec2 sun=vec2(.1*wide+pointer.x*wide*.26,.5+pointer.y*.09);
 float far=length(p-sun);
 float light=.16+.36*exp(-far*2.6);
 float cloud=noise(vec2(p.x*2.2-time*.03,q.y*11.))*noise(vec2(p.x*.9+time*.02,q.y*5.));
 light+=smoothstep(.34,.8,cloud)*.26*smoothstep(.35,.7,q.y);
 float disc=1.-step(.13,far);
 float slits=step(.45,fract((sun.y-q.y)*26.+.2))*step(q.y,sun.y-.015);
 disc*=1.-slits*.8;
 float lit=0.;
 for(int i=0;i<4;i++){
  float n=float(i);
  float speed=.35+n*.55;
  float h=.40-n*.085+(ridge(x*speed*1.3+n*7.3,n*4.1+2.,9.)-.45)*(.20-n*.012);
  if(q.y<h){
   float slope=ridge((x+.02)*speed*1.3+n*7.3,n*4.1+2.,9.)-ridge((x-.02)*speed*1.3+n*7.3,n*4.1+2.,9.);
   float face=clamp(.5+slope*9.*sign(p.x-sun.x),0.,1.);
   float depth=(h-q.y)*5.;
   light=mix(.62-n*.13,.10,clamp(depth*.8,0.,1.))*(.45+.75*face);
   disc=0.;
  }
 }
 float water=smoothstep(.115,.1,q.y);
 if(water>.5){
  float wave=noise(vec2(p.x*7.+time*.12,q.y*90.+time*.3));
  float path=exp(-abs(p.x-sun.x)*(5.-q.y*8.));
  light=.12+wave*.2+path*step(.42,wave)*.7;
  lit=path*step(.5,wave);
 }
 float level=bayer(px);
 float amount=dark>.5?light:1.-light*1.25;
 amount=mix(amount,dark>.5?0.:.04,smoothstep(.55,.98,q.y)*.85);
 float mark=step(level,clamp(amount,0.,1.));
 vec3 c=mix(tones[0],page,dark>.5?.12:.0);
 float glow=step(level,disc*.96+lit*.8);
 vec3 colour=mix(c,tones[1],glow);
 float alpha=max(mark*(dark>.5?.85:.8),glow);
 return vec4(colour,alpha);
}`;

const photo = `
${bayer}
vec4 paint(vec2 uv){
 float cell=max(1.,values.x);
 vec2 px=floor(uv*size/cell);
 vec2 q=(px+.5)*cell/size;
 float depth=clamp((values.y-q.y)/max(values.y,.01),0.,1.)*step(.01,values.y);
 q.x+=sin(q.y*110.+time*1.1+sin(q.x*14.)*1.5)*.006*depth;
 q.x+=pointer.x*.012;
 q=clamp((q-.5)*.96+.5,0.,1.);
 vec3 c=texture2D(mark,q).rgb;
 float light=dot(c,vec3(.3,.59,.11));
 light=smoothstep(.03,.78,pow(light,.82));
 vec2 lamp=(uv-.5-pointer*.5)*vec2(size.x/size.y,1.);
 light=clamp(light+near*.22*exp(-dot(lamp,lamp)*16.),0.,1.);
 float warm=smoothstep(.05,.32,c.r-c.b)*smoothstep(.3,.62,light);
 float level=bayer(px);
 vec3 deep=dark>.5?page:mix(tones[0],ink,.72);
 vec3 mid=dark>.5?mix(tones[0],page,.25):tones[0];
 vec3 high=dark>.5?mix(tones[0],ink,.72):page;
 float at=light*2.;
 vec3 colour=at<1.?mix(deep,mid,step(level,at)):mix(mid,high,step(level,at-1.));
 colour=mix(colour,tones[1],step(fract(level+.37),warm*.72)*step(.8,at));
 return vec4(colour,1.);
}`;

function usePhoto(src: string | undefined) {
  const [photo, setPhoto] = useState<HTMLImageElement | null>(null);
  const wanted = useRef(src);
  wanted.current = src;
  useEffect(() => {
    setPhoto(null);
    if (!src) return;
    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => wanted.current === src && setPhoto(image);
    image.src = src;
  }, [src]);
  return photo;
}

export function DitheringHero({
  title,
  text,
  children,
  src,
  alt = '',
  water = 0,
  grain = src ? 2 : 3,
  speed = 1,
  tones = ['--primary', '--ember-via'],
  className,
}: DitheringHeroProps) {
  const picture = usePhoto(src);
  return (
    <section data-slot="dithering-hero" className={cn(heroFrame, className)}>
      <div className="grid items-center gap-10 px-6 py-10 @3xl:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] @3xl:px-12 @3xl:py-14 @5xl:px-16">
        <HeroCopy title={title} text={text}>
          {children}
        </HeroCopy>
        <div className="mx-auto aspect-2/3 w-full max-w-96 overflow-hidden border bg-muted [border-radius:50%_50%_1.5rem_1.5rem/33.4%_33.4%_1.5rem_1.5rem]">
          {alt ? <span className="sr-only">{alt}</span> : null}
          {src && !picture ? null : (
            <ShaderPanel
              fragment={picture ? photo : scene}
              tones={tones}
              values={[grain, water]}
              speed={speed}
              draw={
                picture
                  ? (context, width, height) => {
                      const { naturalWidth: w, naturalHeight: h } = picture;
                      const scale = Math.max(width / w, height / h);
                      context.drawImage(
                        picture,
                        (width - w * scale) / 2,
                        (height - h * scale) / 2,
                        w * scale,
                        h * scale,
                      );
                    }
                  : undefined
              }
              drawKey={picture ? src : ''}
              className="size-full [image-rendering:pixelated]"
            />
          )}
        </div>
      </div>
    </section>
  );
}
